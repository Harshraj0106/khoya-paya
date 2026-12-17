import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Address, Line, Order } from '@/types'
import type { PayForm } from '@/lib/payment'

export const MAX_QTY = 5

/** Enough to preselect a method next time. Never a number, a CVV or a UPI ID. */
export type LastPay = Pick<PayForm, 'kind' | 'upi' | 'card' | 'bank'>

export interface Removed {
  line: Line
  at: number
  coupon: string | null
}

interface Shop {
  lines: Line[]
  coupon: string | null
  wished: string[]
  addresses: Address[]
  addressId: string
  lastPay: LastPay | null
  order: Order | null

  /** Returns false when the line is already at the limit. */
  add: (productId: string, variantId: string) => boolean
  setQty: (id: string, qty: number) => void
  /** Moves a line to another variant, merging if that variant is already in the bag. */
  changeVariant: (id: string, variantId: string) => void
  remove: (id: string) => Removed | null
  restore: (r: Removed) => void
  toggleWish: (productId: string) => void
  wish: (productId: string) => void
  applyCoupon: (code: string) => void
  dropCoupon: () => void
  saveAddress: (a: Address) => void
  pickAddress: (id: string) => void
  placeOrder: (order: Order, lastPay: LastPay) => void
  emptyBag: () => void
}

const lineId = (p: string, v: string) => `${p}:${v}`
const clamp = (n: number) => Math.min(MAX_QTY, Math.max(1, Math.trunc(n) || 1))

const firstAddress: Address = {
  id: 'home',
  label: 'Home',
  name: 'Asha Rao',
  phone: '9876543210',
  pincode: '284001',
  street: '14 Station Road, Civil Lines',
  city: 'Jhansi',
  state: 'Uttar Pradesh',
}

/** Storage can be edited, half-written or from an older build. Keep what makes sense. */
function tidy(saved: Partial<Shop>): Partial<Shop> {
  const { lines, wished, addresses, ...rest } = saved
  const good = Array.isArray(lines)
    ? lines
        .filter((l) => l?.id && l.productId && l.variantId)
        .map((l) => ({ ...l, qty: clamp(l.qty) }))
    : []
  return {
    ...rest,
    lines: good,
    wished: Array.isArray(wished) ? wished : [],
    addresses: Array.isArray(addresses) && addresses.length ? addresses : [firstAddress],
  }
}

export const useShop = create<Shop>()(
  persist(
    (set, get) => ({
      lines: [],
      coupon: null,
      wished: [],
      addresses: [firstAddress],
      addressId: firstAddress.id,
      lastPay: null,
      order: null,

      add(productId, variantId) {
        const id = lineId(productId, variantId)
        const { lines } = get()
        const old = lines.find((l) => l.id === id)
        if (old && old.qty >= MAX_QTY) return false
        set({
          lines: old
            ? lines.map((l) => (l === old ? { ...l, qty: l.qty + 1 } : l))
            : [...lines, { id, productId, variantId, qty: 1 }],
        })
        return true
      },

      setQty: (id, qty) =>
        set((s) => ({ lines: s.lines.map((l) => (l.id === id ? { ...l, qty: clamp(qty) } : l)) })),

      changeVariant: (id, variantId) =>
        set((s) => {
          const line = s.lines.find((l) => l.id === id)
          if (!line || line.variantId === variantId) return s
          const to = lineId(line.productId, variantId)
          const twin = s.lines.find((l) => l.id === to)
          const moved = { ...line, id: to, variantId, qty: clamp(line.qty + (twin?.qty ?? 0)) }
          return { lines: s.lines.filter((l) => l !== twin).map((l) => (l === line ? moved : l)) }
        }),

      remove(id) {
        const { lines, coupon } = get()
        const at = lines.findIndex((l) => l.id === id)
        const line = lines[at]
        if (!line) return null
        set({ lines: lines.filter((l) => l !== line) })
        return { line, at, coupon }
      },

      restore: ({ line, at, coupon }) =>
        set((s) => {
          const twin = s.lines.find((l) => l.id === line.id)
          return {
            lines: twin
              ? s.lines.map((l) => (l === twin ? { ...l, qty: clamp(l.qty + line.qty) } : l))
              : s.lines.toSpliced(at, 0, line),
            // Removing the line may have cost them the coupon, so undo brings that back too.
            coupon: s.coupon ?? coupon,
          }
        }),

      toggleWish: (id) =>
        set((s) => ({
          wished: s.wished.includes(id) ? s.wished.filter((w) => w !== id) : [...s.wished, id],
        })),
      wish: (id) => set((s) => (s.wished.includes(id) ? s : { wished: [...s.wished, id] })),

      applyCoupon: (coupon) => set({ coupon }),
      dropCoupon: () => set({ coupon: null }),

      saveAddress: (a) => set((s) => ({ addresses: [...s.addresses, a], addressId: a.id })),
      pickAddress: (addressId) => set({ addressId }),

      // One write, so there is never a moment with both a paid order and a full bag.
      placeOrder: (order, lastPay) => set({ order, lastPay, lines: [], coupon: null }),
      emptyBag: () => set({ lines: [], coupon: null }),
    }),
    {
      name: 'khoya-paya',
      version: 1,
      merge: (saved, fresh) => ({ ...fresh, ...tidy((saved ?? {}) as Partial<Shop>) }),
    },
  ),
)

// Two tabs, one bag.
window.addEventListener('storage', (e) => {
  if (e.key === 'khoya-paya') void useShop.persist.rehydrate()
})

export const lastPayFrom = (p: PayForm): LastPay => ({
  kind: p.kind,
  upi: p.upi,
  card: p.card === 'new' ? '' : p.card,
  bank: p.bank,
})

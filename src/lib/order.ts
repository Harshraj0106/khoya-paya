import type { BagItem } from '@/store/useBag'
import type { Address, Order } from '@/types'
import { addDays } from './dates'
import { paidWith, type PayForm } from './payment'
import type { Totals } from './pricing'

export const windows = ['8 am to 12 noon', '12 noon to 4 pm', '4 pm to 8 pm']

/** The four days on offer. The first is two days out, because things must leave the cloakroom. */
export const slotDays = (now = new Date()) => [2, 3, 4, 5].map((n) => addDays(now, n))

export interface Slot {
  day: number
  window: number
}

const pad = (n: number) => String(n).padStart(2, '0')

/** KP-261217-4821: readable over the phone, sortable by day. */
export const orderId = (now: Date, rand = Math.random()) =>
  `KP-${pad(now.getFullYear() % 100)}${pad(now.getMonth() + 1)}${pad(now.getDate())}-${1000 + Math.floor(rand * 9000)}`

interface Parts {
  items: BagItem[]
  totals: Totals
  coupon: string | null
  address: Address
  slot: Slot
  pay: PayForm
}

/** A snapshot. Nothing on the success screen is recalculated, so it can't drift. */
export function makeOrder(p: Parts, now = new Date()): Order {
  return {
    id: orderId(now),
    placedAt: now.toISOString(),
    paidWith: paidWith(p.pay),
    cod: p.pay.kind === 'cod',
    deliverOn: slotDays(now)[p.slot.day]!.toISOString(),
    deliverBetween: windows[p.slot.window]!,
    address: p.address,
    coupon: p.coupon,
    totals: p.totals,
    items: p.items.map((i) => ({
      productId: i.productId,
      name: i.product.name,
      brand: i.product.brand,
      variant: i.variant.name,
      qty: i.qty,
      price: i.price,
    })),
  }
}

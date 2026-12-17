import { create } from 'zustand'
import { getCoupons, getProducts } from '@/api'
import type { Coupon, Product } from '@/types'

interface Catalog {
  status: 'idle' | 'loading' | 'ready' | 'failed'
  products: Product[]
  coupons: Coupon[]
  load: () => Promise<void>
}

export const useCatalog = create<Catalog>()((set, get) => ({
  status: 'idle',
  products: [],
  coupons: [],
  async load() {
    if (get().status === 'loading' || get().status === 'ready') return
    set({ status: 'loading' })
    try {
      const [products, coupons] = await Promise.all([getProducts(), getCoupons()])
      set({ products, coupons, status: 'ready' })
    } catch {
      set({ status: 'failed' })
    }
  },
}))

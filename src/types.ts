export type Category = 'carry' | 'wear' | 'machines' | 'pastimes'

export interface Variant {
  id: string
  name: string
  hex?: string
}

export interface Product {
  id: string
  brand: string
  name: string
  category: Category
  price: number
  mrp: number
  variantLabel: string
  variants: Variant[]
  photo: string
  alt: string
  found: string
}

/** What the bag remembers. Prices are never stored, so they can't go stale. */
export interface Line {
  id: string
  productId: string
  variantId: string
  qty: number
}

export type Coupon = {
  code: string
  title: string
  description: string
  minOrder: number
  /** Last valid moment, ISO. */
  expiresAt: string
  terms: string[]
} & ({ kind: 'flat'; amount: number } | { kind: 'percent'; percent: number; cap: number })

export interface Address {
  id: string
  label: string
  name: string
  phone: string
  pincode: string
  street: string
  city: string
  state: string
}

export type PayKind = 'upi' | 'card' | 'netbanking' | 'cod'

export interface Order {
  id: string
  placedAt: string
  paidWith: string
  cod: boolean
  deliverOn: string
  deliverBetween: string
  address: Address
  coupon: string | null
  totals: import('./lib/pricing').Totals
  items: {
    productId: string
    name: string
    brand: string
    variant: string
    qty: number
    price: number
  }[]
}

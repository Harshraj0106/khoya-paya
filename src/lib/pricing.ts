import { couponIssue, couponWorth } from './coupons'
import type { Coupon } from '@/types'

export const FREE_FROM = 999
export const DELIVERY_FEE = 49
export const COD_BELOW = 5000

export interface Priced {
  price: number
  mrp: number
  qty: number
}

export interface Totals {
  count: number
  mrp: number
  discount: number
  /** Selling price before coupon. Delivery and coupon minimums are both judged on this. */
  value: number
  couponOff: number
  delivery: number
  payable: number
  savings: number
  freeDeliveryGap: number
}

/**
 * The only place money is worked out. Every screen renders this object and adds nothing.
 * An unusable coupon counts as no coupon, so totals stay right even before the UI drops it.
 */
export function getTotals(bag: Priced[], coupon: Coupon | null, now = new Date()): Totals {
  const sum = (of: (i: Priced) => number) => bag.reduce((n, i) => n + of(i) * i.qty, 0)

  const mrp = sum((i) => i.mrp)
  const value = sum((i) => i.price)
  const couponOff = coupon && !couponIssue(coupon, value, now) ? couponWorth(coupon, value) : 0
  const delivery = bag.length === 0 || value >= FREE_FROM ? 0 : DELIVERY_FEE

  return {
    count: sum(() => 1),
    mrp,
    discount: mrp - value,
    value,
    couponOff,
    delivery,
    payable: value - couponOff + delivery,
    savings: mrp - value + couponOff,
    freeDeliveryGap: Math.max(0, FREE_FROM - value),
  }
}

export const codAllowed = (payable: number) => payable < COD_BELOW

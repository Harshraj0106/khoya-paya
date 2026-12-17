import coupons from '@/data/coupons.json'
import products from '@/data/products.json'
import { addDays, endOfDay } from '@/lib/dates'
import type { Coupon, Product } from '@/types'

export const wait = (ms: number) => new Promise((done) => setTimeout(done, ms))

export async function getProducts() {
  await wait(800)
  return products as Product[]
}

/** Expiry is stored as "days from now" so the demo always has live and expired coupons. */
export async function getCoupons(now = new Date()) {
  await wait(500)
  return coupons.map(({ expiresInDays, ...c }) => ({
    ...c,
    expiresAt: endOfDay(addDays(now, expiresInDays)).toISOString(),
  })) as Coupon[]
}

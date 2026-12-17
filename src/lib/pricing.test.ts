import { describe, expect, it } from 'vitest'
import { codAllowed, getTotals } from './pricing'
import { capped, flat } from '@/test/fixtures'

const one = (price: number, mrp = price) => [{ price, mrp, qty: 1 }]

describe('getTotals', () => {
  it('is all zeroes for an empty bag, with no delivery fee', () => {
    expect(getTotals([], null)).toMatchObject({ count: 0, mrp: 0, delivery: 0, payable: 0 })
  })

  it('multiplies by quantity and keeps MRP, discount and value consistent', () => {
    const t = getTotals(
      [
        { price: 349, mrp: 699, qty: 3 },
        { price: 1299, mrp: 1999, qty: 1 },
      ],
      null,
    )
    expect(t).toMatchObject({ count: 4, mrp: 4096, value: 2346, discount: 1750, payable: 2346 })
    expect(t.mrp - t.discount).toBe(t.value)
  })

  it.each([
    [998, 49, 1],
    [999, 0, 0],
    [1000, 0, 0],
  ])('order of ₹%i pays ₹%i delivery and is ₹%i short', (price, delivery, gap) => {
    const t = getTotals(one(price), null)
    expect(t.delivery).toBe(delivery)
    expect(t.freeDeliveryGap).toBe(gap)
    expect(t.payable).toBe(price + delivery)
  })

  it('keeps delivery free when the coupon takes the bill under ₹999', () => {
    const t = getTotals(one(999), flat(200, 999))
    expect(t).toMatchObject({ couponOff: 200, delivery: 0, payable: 799, freeDeliveryGap: 0 })
  })

  it('ignores a coupon that does not qualify', () => {
    expect(getTotals(one(998), flat(200, 999)).couponOff).toBe(0)
    expect(getTotals(one(5000), flat(200, 0, -1)).couponOff).toBe(0)
  })

  it('never takes off more than the order is worth', () => {
    const t = getTotals(one(149), flat(200, 0))
    expect(t).toMatchObject({ couponOff: 149, delivery: 49, payable: 49 })
  })

  it('counts product discount and coupon as savings, not delivery', () => {
    expect(getTotals(one(1000, 1500), capped(15, 300)).savings).toBe(650)
  })

  it('only ever produces whole rupees', () => {
    const t = getTotals(one(1333), capped(15, 300))
    expect(t.couponOff).toBe(199)
    expect(Object.values(t).every(Number.isInteger)).toBe(true)
  })
})

describe('cash on delivery', () => {
  it.each([
    [4999, true],
    [5000, false],
    [5001, false],
  ])('₹%i → %s', (payable, ok) => expect(codAllowed(payable)).toBe(ok))

  it('is judged on the final amount, so a coupon can bring it back', () => {
    expect(codAllowed(getTotals(one(5000), null).payable)).toBe(false)
    expect(codAllowed(getTotals(one(5000), flat(1, 0)).payable)).toBe(true)
  })
})

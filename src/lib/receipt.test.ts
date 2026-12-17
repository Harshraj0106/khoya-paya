import { describe, expect, it } from 'vitest'
import products from '@/data/products.json'
import { flat } from '@/test/fixtures'
import type { Product } from '@/types'
import { joinBag } from '@/store/useBag'
import { makeOrder, orderId, slotDays } from './order'
import { emptyPay } from './payment'
import { getTotals } from './pricing'
import { receiptHtml, receiptText } from './receipt'

const now = new Date(2026, 11, 17, 18, 5)
const items = joinBag(
  [{ id: 'clock:red', productId: 'clock', variantId: 'red', qty: 3 }],
  products as Product[],
)
const address = {
  id: 'a',
  label: 'Home',
  name: '<img src=x>',
  phone: '9876543210',
  pincode: '284001',
  street: '1 Road',
  city: 'Jhansi',
  state: 'Uttar Pradesh',
}
const order = makeOrder(
  {
    items,
    address,
    coupon: 'FLAT',
    slot: { day: 1, window: 2 },
    totals: getTotals(items, flat(200, 999)),
    pay: { ...emptyPay, kind: 'cod' },
  },
  now,
)

describe('order and receipt', () => {
  it('has an id that sorts by day', () => {
    expect(orderId(now, 0)).toBe('KP-261217-1000')
    expect(orderId(now, 0.9999)).toBe('KP-261217-9999')
  })

  it('delivers on the chosen day, across a month end too', () => {
    expect(new Date(order.deliverOn).getDate()).toBe(20)
    expect(slotDays(new Date(2026, 11, 30))[0]!.getFullYear()).toBe(2027)
  })

  it('shows the same amounts as the bag did', () => {
    expect(receiptText(order)).toContain('3 × Twin-bell alarm clock (Red), ₹1,347')
    expect(receiptText(order)).toContain('To pay on delivery: ₹1,147')
    expect(receiptHtml(order)).toContain('−₹200')
  })

  it('escapes what the shopper typed', () => {
    expect(receiptHtml(order)).not.toContain('<img')
  })
})

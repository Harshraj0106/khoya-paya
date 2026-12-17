import { act, renderHook } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import products from '@/data/products.json'
import { flat } from '@/test/fixtures'
import type { Order, Product } from '@/types'
import { useCatalog } from './catalog'
import { MAX_QTY, useShop } from './shop'
import { useToasts } from './toasts'
import { useBag } from './useBag'
import { useCouponGuard } from './useCouponGuard'

const shop = useShop.getState
const bag = () => shop().lines.map((l) => [l.id, l.qty])

beforeEach(() => {
  useShop.setState(useShop.getInitialState(), true)
  useToasts.setState({ list: [] })
})

describe('lines', () => {
  it('keeps variants apart and stacks repeats', () => {
    shop().add('hat', 'm')
    shop().add('hat', 'l')
    shop().add('hat', 'm')
    expect(bag()).toEqual([
      ['hat:m', 2],
      ['hat:l', 1],
    ])
  })

  it('stays between one and the limit', () => {
    shop().add('hat', 'm')
    shop().setQty('hat:m', 0)
    expect(bag()).toEqual([['hat:m', 1]])
    shop().setQty('hat:m', 99)
    expect(bag()).toEqual([['hat:m', MAX_QTY]])
    expect(shop().add('hat', 'm')).toBe(false)
  })

  it('merges when a variant changes into one already in the bag', () => {
    shop().add('hat', 'm')
    shop().add('clock', 'red')
    shop().add('hat', 'l')
    shop().setQty('hat:l', 2)
    shop().changeVariant('hat:m', 'l')
    expect(bag()).toEqual([
      ['hat:l', 3],
      ['clock:red', 1],
    ])
  })

  it('undoes a removal in the same place, coupon included', () => {
    for (const p of ['a', 'b', 'c']) shop().add(p, 'x')
    shop().applyCoupon('FLAT')
    const gone = shop().remove('b:x')!
    shop().dropCoupon()
    shop().restore(gone)
    expect(bag().map(([id]) => id)).toEqual(['a:x', 'b:x', 'c:x'])
    expect(shop().coupon).toBe('FLAT')
  })
})

describe('coupon guard', () => {
  const start = () => {
    useCatalog.setState({
      status: 'ready',
      products: products as Product[],
      coupons: [flat(200, 999, 5, 'PEHLA200')],
    })
    return renderHook(() => {
      useCouponGuard()
      return useBag().totals
    })
  }

  it('drops the coupon when a quantity change takes the bag under its minimum', () => {
    const { result } = start()
    act(() => {
      shop().add('umbrella', 'pink')
      shop().setQty('umbrella:pink', 3)
      shop().applyCoupon('PEHLA200')
    })
    expect(result.current).toMatchObject({ value: 1047, couponOff: 200, payable: 847 })

    act(() => shop().setQty('umbrella:pink', 2))
    expect(shop().coupon).toBeNull()
    expect(result.current).toMatchObject({ value: 698, couponOff: 0, delivery: 49, payable: 747 })
    expect(useToasts.getState().list[0]?.text).toBe(
      'PEHLA200 came off. It needs an order of ₹999 and your bag is now ₹698.',
    )
  })

  it('leaves a coupon alone at exactly its minimum', () => {
    start()
    act(() => {
      shop().add('hat', 'm')
      shop().applyCoupon('PEHLA200')
    })
    expect(shop().coupon).toBe('PEHLA200')
  })
})

it('empties bag and coupon in the same step as the order', () => {
  shop().add('hat', 'm')
  shop().applyCoupon('X')
  shop().placeOrder({ id: 'KP-1' } as Order, { kind: 'cod', upi: 'id', card: '', bank: '' })
  expect(shop()).toMatchObject({ lines: [], coupon: null, order: { id: 'KP-1' } })
})

it.each([
  ['null lines', { lines: null }],
  ['a half-written line', { lines: [{ id: 'hat:m' }, null] }],
  ['no state at all', undefined],
])('survives %s in storage', async (_, state) => {
  localStorage.setItem('khoya-paya', JSON.stringify({ state, version: 1 }))
  await useShop.persist.rehydrate()
  expect(shop().lines).toEqual([])
  expect(shop().addresses).toHaveLength(1)
})

it('clamps a tampered quantity', async () => {
  const line = { id: 'hat:m', productId: 'hat', variantId: 'm', qty: 9999 }
  localStorage.setItem('khoya-paya', JSON.stringify({ state: { lines: [line] }, version: 1 }))
  await useShop.persist.rehydrate()
  expect(shop().lines[0]?.qty).toBe(MAX_QTY)
})

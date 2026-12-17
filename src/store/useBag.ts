import { useMemo } from 'react'
import { getTotals } from '@/lib/pricing'
import type { Line, Product, Variant } from '@/types'
import { useCatalog } from './catalog'
import { useShop } from './shop'

export interface BagItem extends Line {
  product: Product
  variant: Variant
  price: number
  mrp: number
}

/** Lines whose product or variant no longer exists are skipped rather than shown broken. */
export const joinBag = (lines: Line[], products: Product[]): BagItem[] =>
  lines.flatMap((l) => {
    const product = products.find((p) => p.id === l.productId)
    const variant = product?.variants.find((v) => v.id === l.variantId)
    return product && variant
      ? [{ ...l, product, variant, price: product.price, mrp: product.mrp }]
      : []
  })

/** The bag as every screen sees it: items, applied coupon and totals from one calculation. */
export function useBag() {
  const { status, products, coupons } = useCatalog()
  const lines = useShop((s) => s.lines)
  const code = useShop((s) => s.coupon)

  return useMemo(() => {
    const items = joinBag(lines, products)
    const coupon = coupons.find((c) => c.code === code) ?? null
    return { status, items, coupon, totals: getTotals(items, coupon) }
  }, [status, products, coupons, lines, code])
}

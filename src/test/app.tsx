import { render } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import data from '@/data/products.json'
import { Bag } from '@/pages/Bag'
import { Checkout } from '@/pages/Checkout'
import { Coupons } from '@/pages/Coupons'
import { useCatalog } from '@/store/catalog'
import { useShop } from '@/store/shop'
import type { Coupon, Product } from '@/types'
import { capped, flat } from './fixtures'

const coupons: Coupon[] = [
  flat(200, 999, 5, 'PEHLA200'),
  capped(15, 300, 799, 5, 'SLEEPER15'),
  flat(90, 0, -7, 'OLD'),
]

/** Opens a screen with a known bag. `lines` is [product, variant, qty]. */
export function openApp(path: string, lines: [string, string, number][], coupon?: string) {
  useCatalog.setState({ status: 'ready', products: data as Product[], coupons })
  useShop.setState({
    ...useShop.getInitialState(),
    coupon: coupon ?? null,
    lines: lines.map(([productId, variantId, qty]) => ({
      id: `${productId}:${variantId}`,
      productId,
      variantId,
      qty,
    })),
  })
  const router = createMemoryRouter(
    [
      { path: '/bag', element: <Bag /> },
      { path: '/coupons', element: <Coupons /> },
      { path: '/checkout', element: <Checkout /> },
      { path: '/success', element: <p>success</p> },
    ],
    { initialEntries: [path] },
  )
  render(<RouterProvider router={router} />)
  return { user: userEvent.setup(), router }
}

import { Link, useNavigate } from 'react-router-dom'
import { ProductArt } from '@/components/art'
import { Board } from '@/components/Board'
import { Button, buttonClass } from '@/components/Button'
import { EmptyState } from '@/components/EmptyState'
import { PriceRows } from '@/components/PriceSlip'
import { ProductPhoto } from '@/components/ProductPhoto'
import { Route } from '@/components/Route'
import { stock } from '@/components/stock'
import { PunchedTicket } from '@/features/success/PunchedTicket'
import { ReceiptActions } from '@/features/success/ReceiptActions'
import { dateTime, longDate } from '@/lib/dates'
import { rupees } from '@/lib/money'
import { paidLabel } from '@/lib/receipt'
import { useCatalog } from '@/store/catalog'
import { useShop } from '@/store/shop'

export function Success() {
  const order = useShop((s) => s.order)
  const products = useCatalog((s) => s.products)
  const go = useNavigate()

  if (!order)
    return (
      <>
        <title>No order yet, Khoya Paya</title>
        <EmptyState
          as="h1"
          title="No order to show yet"
          action={
            <Link to="/" className={buttonClass()}>
              Start shopping
            </Link>
          }
        >
          This page fills in once you've placed an order on this device.
        </EmptyState>
      </>
    )

  const facts = [
    ['Order ID', order.id],
    [paidLabel(order), rupees(order.totals.payable)],
    ['Payment method', order.paidWith],
    ['Placed on', dateTime(order.placedAt)],
  ]

  return (
    <div className="mx-auto w-full max-w-page px-4 pb-10 sm:px-8">
      <title>Order placed, Khoya Paya</title>
      <Route at="Order placed" />
      <div className="mx-auto mt-6 max-w-2xl">
        <PunchedTicket>
          <Board hindi="मिल गया" title="Order placed" className="mt-4 justify-center bg-board" />
          <p className="mt-4 text-lead font-semibold text-balance">
            Arriving {longDate(order.deliverOn)}, {order.deliverBetween}
          </p>
          <p className="mx-auto mt-1 max-w-md text-balance">
            {order.address.street}, {order.address.city}, {order.address.state}{' '}
            {order.address.pincode}
          </p>
        </PunchedTicket>

        <div className="slip-edge mt-5 rounded-t-slip bg-white px-5 pt-5 pb-8 sm:px-8">
          <dl className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {facts.map(([k, v]) => (
              <div key={k}>
                <dt className="text-note text-soft">{k}</dt>
                <dd className="text-lead font-bold tabular-nums">{v}</dd>
              </div>
            ))}
          </dl>

          <h2 className="mt-6 border-t-2 border-dashed border-line pt-5 font-sign text-title">
            Rescued from the cloakroom
          </h2>
          <ul className="my-3 space-y-3">
            {order.items.map((i) => {
              const product = products.find((p) => p.id === i.productId)
              return (
                <li key={i.productId + i.variant} className="flex items-center gap-4">
                  <div
                    className={`size-14 shrink-0 overflow-hidden rounded-tag ${product ? stock[product.category] : 'bg-line'}`}
                  >
                    {product ? (
                      <ProductPhoto
                        product={product}
                        variant={product.variants.find((v) => v.name === i.variant)}
                      />
                    ) : (
                      <ProductArt id={i.productId} />
                    )}
                  </div>
                  <p className="min-w-0 flex-1 leading-tight font-medium">
                    {i.name}
                    <span className="block text-note text-soft">
                      {i.variant}, {i.qty} × {rupees(i.price)}
                    </span>
                  </p>
                  <span className="money font-semibold">{rupees(i.price * i.qty)}</span>
                </li>
              )
            })}
          </ul>
          <PriceRows
            totals={order.totals}
            code={order.coupon}
            totalLabel={paidLabel(order)}
            className="border-t-2 border-dashed border-line pt-3"
          />
        </div>

        <div className="mt-5 grid gap-3 print:hidden">
          <Button
            onClick={() => {
              useShop.getState().emptyBag()
              go('/')
            }}
          >
            Continue shopping
          </Button>
          <ReceiptActions order={order} />
        </div>
      </div>
    </div>
  )
}

import { AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ActionBar } from '@/components/ActionBar'
import { Board } from '@/components/Board'
import { buttonClass } from '@/components/Button'
import { EmptyState } from '@/components/EmptyState'
import { PriceRows, Savings } from '@/components/PriceSlip'
import { Route } from '@/components/Route'
import { BagLine } from '@/features/bag/BagLine'
import { BagSkeleton } from '@/features/bag/BagSkeleton'
import { CouponSlot } from '@/features/bag/CouponSlot'
import { DeliveryNudge } from '@/features/bag/DeliveryNudge'
import { useShop } from '@/store/shop'
import { useBag } from '@/store/useBag'

export function Bag() {
  const { status, items, coupon, totals } = useBag()
  const expecting = useShop((s) => s.lines.length)

  return (
    <div className="mx-auto w-full max-w-page px-4 pb-8 sm:px-8">
      <title>Your bag, Khoya Paya</title>
      <Route at="Bag" />
      <Board hindi="थैला" title="Your bag" className="mt-6" />

      {status !== 'ready' && expecting > 0 ? (
        <BagSkeleton rows={expecting} />
      ) : !items.length ? (
        <EmptyState
          title="Nothing on the rack"
          action={
            <Link to="/" className={buttonClass()}>
              Look through the lost things
            </Link>
          }
        >
          Your bag is empty, which is how most of our stock got here in the first place.
        </EmptyState>
      ) : (
        <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1fr_24rem] lg:gap-10">
          <section aria-label="Items" className="rounded-slip bg-white px-4 sm:px-6">
            <ul>
              <AnimatePresence initial={false}>
                {items.map((i) => (
                  <BagLine key={i.id} item={i} />
                ))}
              </AnimatePresence>
            </ul>
          </section>

          <aside aria-label="Price details" className="flex flex-col gap-4 lg:sticky lg:top-24">
            <DeliveryNudge gap={totals.freeDeliveryGap} />
            <CouponSlot coupon={coupon} value={totals.value} />
            <div id="price" className="slip-edge rounded-t-slip bg-white px-5 pt-5 pb-7">
              <h2 className="mb-2 font-sign text-title">Price details</h2>
              <div aria-live="polite">
                <PriceRows totals={totals} code={coupon?.code} />
                <Savings amount={totals.savings} />
              </div>
              <Link to="/checkout" className={buttonClass('solid', 'mt-4 w-full max-lg:hidden')}>
                Go to checkout
              </Link>
            </div>
          </aside>

          <ActionBar
            payable={totals.payable}
            note={
              <a
                href="#price"
                className="inline-flex min-h-11 items-center text-note font-semibold text-coach underline underline-offset-4"
              >
                Price details
              </a>
            }
          >
            <Link to="/checkout" className={buttonClass()}>
              Go to checkout
            </Link>
          </ActionBar>
        </div>
      )}
    </div>
  )
}

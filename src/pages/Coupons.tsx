import { Link, useNavigate } from 'react-router-dom'
import { Board } from '@/components/Board'
import { Route } from '@/components/Route'
import { CodeForm } from '@/features/coupons/CodeForm'
import { CouponTicket } from '@/features/coupons/CouponTicket'
import { bestCoupon, couponIssue, couponWorth } from '@/lib/coupons'
import { rupees } from '@/lib/money'
import { useCatalog } from '@/store/catalog'
import { useShop } from '@/store/shop'
import { toast } from '@/store/toasts'
import { useBag } from '@/store/useBag'
import type { Coupon } from '@/types'

const heading = 'mt-8 mb-3 font-sign text-title'

export function Coupons() {
  const { status, coupon: applied, totals } = useBag()
  const coupons = useCatalog((s) => s.coupons)
  const { applyCoupon, dropCoupon } = useShop.getState()
  const go = useNavigate()
  const { value } = totals

  const best = bestCoupon(coupons, value)
  const worth = (c: Coupon) => couponWorth(c, value)
  const open = coupons.filter((c) => !couponIssue(c, value)).sort((a, b) => worth(b) - worth(a))
  // Closest to unlocking first, expired last.
  const shut = coupons
    .filter((c) => couponIssue(c, value))
    .sort((a, b) => {
      const gone = (c: Coupon) => +(couponIssue(c, value)?.why === 'expired')
      return gone(a) - gone(b) || a.minOrder - b.minOrder
    })

  const apply = (c: Coupon) => {
    applyCoupon(c.code)
    toast(`${c.code} applied. That's ${rupees(worth(c))} off.`)
    go('/bag')
  }

  const ticket = (c: Coupon) => (
    <CouponTicket
      key={c.code}
      coupon={c}
      value={value}
      best={c === best}
      applied={c === applied}
      apply={apply}
      remove={dropCoupon}
    />
  )

  return (
    <div className="mx-auto w-full max-w-page px-4 pb-10 sm:px-8">
      <title>Coupons, Khoya Paya</title>
      <Route at="Coupons" />
      <Board hindi="रियायत" title="Coupons" className="mt-6" />

      <div className="mt-6 grid items-start gap-x-10 lg:grid-cols-[22rem_1fr]">
        <div className="lg:sticky lg:top-24">
          <CodeForm coupons={coupons} value={value} apply={apply} />
          <div className="mt-4 px-1 text-soft">
            Your bag is worth <b className="money text-ink">{rupees(value)}</b> before coupons. One
            coupon per order.
            <Link
              to="/bag"
              className="flex min-h-11 w-fit items-center font-semibold text-coach underline decoration-2 underline-offset-4"
            >
              Back to bag
            </Link>
          </div>
        </div>

        {status !== 'ready' ? (
          <div aria-busy className="space-y-4 max-lg:mt-8">
            {[0, 1, 2].map((i) => (
              <div key={i} className="skeleton h-48 rounded-slip" />
            ))}
          </div>
        ) : (
          <div>
            <section aria-labelledby="open">
              <h2 id="open" className={`${heading} lg:mt-0`}>
                Available
              </h2>
              {open.length ? (
                <ul className="grid gap-4">{open.map(ticket)}</ul>
              ) : (
                <p className="text-soft">
                  Nothing fits this bag yet. The ones below tell you how far off you are.
                </p>
              )}
            </section>
            <section aria-labelledby="shut">
              <h2 id="shut" className={heading}>
                Unavailable
              </h2>
              <ul className="grid gap-4">{shut.map(ticket)}</ul>
            </section>
          </div>
        )}
      </div>
    </div>
  )
}

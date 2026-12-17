import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Button } from '@/components/Button'
import { Icon } from '@/components/icons'
import { bestCoupon, couponWorth } from '@/lib/coupons'
import { rupees } from '@/lib/money'
import { useCatalog } from '@/store/catalog'
import { useShop } from '@/store/shop'
import type { Coupon } from '@/types'

const Applied = ({ coupon, off }: { coupon: Coupon; off: number }) => (
  <div className="ticket-cut relative flex items-center justify-between gap-3 overflow-hidden rounded-slip bg-stock-machines py-2 pr-3 pl-6">
    <div className="py-1">
      <p className="font-bold">{coupon.code}</p>
      <p className="text-note">{coupon.title}</p>
      <Button
        look="quiet"
        className="text-note"
        onClick={useShop.getState().dropCoupon}
        aria-label={`Remove coupon ${coupon.code}`}
      >
        Remove
      </Button>
    </div>
    {/* The rubber stamp. Lands once, when the coupon arrives. */}
    <motion.p
      key={coupon.code}
      initial={{ scale: 2.4, opacity: 0, rotate: -24 }}
      animate={{ scale: 1, opacity: 1, rotate: -8 }}
      transition={{ type: 'spring', stiffness: 420, damping: 22, delay: 0.25 }}
      className="mr-3 rounded-tag border-[3px] border-go px-3 pt-1.5 pb-0.5 text-center font-sign text-title leading-none text-go"
    >
      <span className="money">{rupees(off)}</span>
      <span className="block text-lead">off</span>
    </motion.p>
  </div>
)

export function CouponSlot({ coupon, value }: { coupon: Coupon | null; value: number }) {
  const coupons = useCatalog((s) => s.coupons)
  const best = bestCoupon(coupons, value)
  if (coupon)
    return (
      <div>
        <Applied coupon={coupon} off={couponWorth(coupon, value)} />
        <Link
          to="/coupons"
          className="inline-flex min-h-11 items-center text-note font-semibold text-coach underline decoration-2 underline-offset-4"
        >
          See other coupons
        </Link>
      </div>
    )

  return (
    <Link
      to="/coupons"
      className="ticket-cut flex min-h-16 items-center justify-between gap-3 rounded-slip bg-stock-machines px-6 py-3 focus-visible:underline focus-visible:decoration-[3px]"
    >
      <span>
        <span className="block font-bold">Use a coupon</span>
        <span className="text-note">
          {best
            ? `${best.code} would take ${rupees(couponWorth(best, value))} off this bag`
            : 'See what unlocks as your bag grows'}
        </span>
      </span>
      <Icon name="right" />
    </Link>
  )
}

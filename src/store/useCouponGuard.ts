import { useEffect } from 'react'
import { couponIssue } from '@/lib/coupons'
import { shortDate } from '@/lib/dates'
import { rupees } from '@/lib/money'
import { useShop } from './shop'
import { toast } from './toasts'
import { useBag } from './useBag'

/** Takes the coupon off as soon as the bag stops qualifying, and says why. */
export function useCouponGuard() {
  const { status, coupon, totals } = useBag()
  const code = useShop((s) => s.coupon)
  const drop = useShop((s) => s.dropCoupon)

  useEffect(() => {
    if (status !== 'ready' || !code) return
    if (!coupon) return drop()

    const issue = couponIssue(coupon, totals.value)
    if (!issue) return
    drop()
    toast(
      issue.why === 'expired'
        ? `${code} came off. It expired on ${shortDate(issue.on)}.`
        : `${code} came off. It needs an order of ${rupees(coupon.minOrder)} and your bag is now ${rupees(totals.value)}.`,
    )
  }, [status, code, coupon, totals.value, drop])
}

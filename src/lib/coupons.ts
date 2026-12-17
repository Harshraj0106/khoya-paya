import { shortDate } from './dates'
import { rupees } from './money'
import type { Coupon } from '@/types'

export type Issue = { why: 'expired'; on: string } | { why: 'minimum'; short: number }

/** `value` is always the order value: selling price × qty, before any coupon. */
export function couponIssue(c: Coupon, value: number, now = new Date()): Issue | null {
  if (now > new Date(c.expiresAt)) return { why: 'expired', on: c.expiresAt }
  if (value < c.minOrder) return { why: 'minimum', short: c.minOrder - value }
  return null
}

/** Raw discount, ignoring whether the coupon is usable. */
export function couponWorth(c: Coupon, value: number) {
  const off =
    c.kind === 'flat' ? c.amount : Math.min(Math.floor((value * c.percent) / 100), c.cap)
  return Math.min(off, value)
}

export const issueText = (i: Issue) =>
  i.why === 'expired' ? `Expired on ${shortDate(i.on)}` : `Add ${rupees(i.short)} more to unlock`

/** The usable coupon that takes the most off this bag. On a tie, the one expiring first. */
export function bestCoupon(all: Coupon[], value: number, now = new Date()) {
  return all
    .filter((c) => !couponIssue(c, value, now))
    .sort(
      (a, b) =>
        couponWorth(b, value) - couponWorth(a, value) || a.expiresAt.localeCompare(b.expiresAt),
    )[0]
}

type Check = { ok: true; coupon: Coupon } | { ok: false; error: string }

export function checkCode(typed: string, all: Coupon[], value: number, now = new Date()): Check {
  const code = typed.trim().toUpperCase()
  if (!code) return { ok: false, error: 'Type a code first, like CHAI50.' }

  const coupon = all.find((c) => c.code === code)
  if (!coupon)
    return { ok: false, error: `We don't have a coupon called ${code}. Check the spelling?` }

  const issue = couponIssue(coupon, value, now)
  if (issue?.why === 'expired')
    return { ok: false, error: `${code} expired on ${shortDate(issue.on)}.` }
  if (issue)
    return {
      ok: false,
      error: `${code} needs an order of ${rupees(coupon.minOrder)}. You're ${rupees(issue.short)} away.`,
    }
  return { ok: true, coupon }
}

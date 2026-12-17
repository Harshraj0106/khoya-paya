import { describe, expect, it } from 'vitest'
import { bestCoupon, checkCode, couponIssue, couponWorth, issueText } from './coupons'
import { shortDate } from './dates'
import { capped, flat } from '@/test/fixtures'

describe('couponIssue', () => {
  it('unlocks at exactly the minimum, not one rupee before', () => {
    const c = flat(200, 999)
    expect(couponIssue(c, 999)).toBeNull()
    expect(couponIssue(c, 998)).toEqual({ why: 'minimum', short: 1 })
  })

  it('is valid through its last day and expired right after', () => {
    const c = flat(200, 0, 0)
    const end = new Date(c.expiresAt)
    expect(couponIssue(c, 500, end)).toBeNull()
    expect(couponIssue(c, 500, new Date(+end + 1))?.why).toBe('expired')
  })

  it('reports expiry first, since adding items would not help', () => {
    expect(couponIssue(flat(200, 999, -7), 10)?.why).toBe('expired')
  })

  it('explains itself', () => {
    const old = flat(1, 0, -7)
    expect(issueText({ why: 'minimum', short: 1240 })).toBe('Add ₹1,240 more to unlock')
    expect(issueText({ why: 'expired', on: old.expiresAt })).toBe(
      `Expired on ${shortDate(old.expiresAt)}`,
    )
  })
})

describe('couponWorth', () => {
  it.each([
    [1999, 299],
    [2000, 300],
    [2001, 300],
    [12499, 300],
  ])('15%% up to ₹300 on ₹%i is ₹%i', (value, off) => {
    expect(couponWorth(capped(15, 300), value)).toBe(off)
  })
})

describe('bestCoupon', () => {
  const f200 = flat(200, 999, 5, 'F200')
  const p15 = capped(15, 300, 799, 5, 'P15')

  it('follows the bag', () => {
    expect(bestCoupon([f200, p15], 900)?.code).toBe('P15')
    expect(bestCoupon([f200, p15], 1000)?.code).toBe('F200')
    expect(bestCoupon([f200, p15], 2000)?.code).toBe('P15')
  })

  it('skips expired coupons and returns nothing when none fit', () => {
    expect(bestCoupon([flat(900, 0, -1), f200], 1000)?.code).toBe('F200')
    expect(bestCoupon([f200], 100)).toBeUndefined()
  })

  it('breaks a tie with the one expiring sooner', () => {
    expect(bestCoupon([flat(50, 0, 9, 'LATER'), flat(50, 0, 2, 'SOON')], 500)?.code).toBe('SOON')
  })
})

describe('checkCode', () => {
  const all = [flat(200, 999, 5, 'PEHLA200'), flat(90, 0, -7, 'OLD')]
  const error = (typed: string, value = 2000) => {
    const r = checkCode(typed, all, value)
    return r.ok ? null : r.error
  }

  it('forgives case and stray spaces', () => {
    expect(checkCode('  pehla200 ', all, 999)).toMatchObject({ ok: true })
  })

  it('has a different message for each way to fail', () => {
    expect(error('  ')).toMatch(/type a code/i)
    expect(error('NOPE')).toMatch(/don't have a coupon called NOPE/)
    expect(error('old')).toMatch(/OLD expired on/)
    expect(error('PEHLA200', 759)).toBe('PEHLA200 needs an order of ₹999. You\'re ₹240 away.')
  })
})

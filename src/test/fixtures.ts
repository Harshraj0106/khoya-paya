import { addDays, endOfDay } from '@/lib/dates'
import type { Coupon } from '@/types'

const base = (minOrder: number, days: number, code: string) => ({
  code,
  title: code,
  description: '',
  terms: [],
  minOrder,
  expiresAt: endOfDay(addDays(new Date(), days)).toISOString(),
})

export const flat = (amount: number, minOrder = 0, days = 5, code = 'FLAT'): Coupon => ({
  ...base(minOrder, days, code),
  kind: 'flat',
  amount,
})

export const capped = (
  percent: number,
  cap: number,
  minOrder = 0,
  days = 5,
  code = 'PCT',
): Coupon => ({ ...base(minOrder, days, code), kind: 'percent', percent, cap })

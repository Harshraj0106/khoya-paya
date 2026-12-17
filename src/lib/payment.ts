import { cardBrand, cardNameError, cardNumberError, cvvError, digits, expiryError } from './card'
import { codAllowed } from './pricing'
import type { PayKind } from '@/types'

export const upiApps = { gpay: 'Google Pay', phonepe: 'PhonePe', paytm: 'Paytm' } as const
export type UpiApp = keyof typeof upiApps

/** Demo cards. Only a masked tail exists, there is no full number anywhere. */
export const savedCards = [
  { id: 'visa4242', brand: 'Visa', last4: '4242', bank: 'HDFC Bank', expiry: '08/29' },
  { id: 'rupay8014', brand: 'RuPay', last4: '8014', bank: 'State Bank of India', expiry: '03/28' },
] as const

/** Everything typed into the payment form. Lives in component state only, never persisted. */
export interface PayForm {
  kind: PayKind
  upi: UpiApp | 'id'
  upiId: string
  /** A saved card's id, or 'new'. */
  card: string
  savedCvv: string
  number: string
  expiry: string
  cvv: string
  name: string
  bank: string
}

export const emptyPay: PayForm = {
  kind: 'upi',
  upi: 'gpay',
  upiId: '',
  card: savedCards[0].id,
  savedCvv: '',
  number: '',
  expiry: '',
  cvv: '',
  name: '',
  bank: '',
}

export function upiError(s: string) {
  const id = s.trim()
  if (!id) return 'Enter your UPI ID, like asha@okhdfc.'
  if (!id.includes('@')) return 'A UPI ID has an @ in the middle, like asha@okhdfc.'
  if (/@.+\.\w+$/.test(id))
    return 'That looks like an email. A UPI ID ends in a bank handle, like @okhdfc.'
  if (!/^[a-z\d._-]{2,}@[a-z][a-z\d]+$/i.test(id))
    return 'Check both sides of the @. It should look like asha@okhdfc.'
  return null
}

/** What still stops this payment, or null when the Pay button may wake up. */
export function payIssue(p: PayForm, payable: number, now = new Date()): string | null {
  switch (p.kind) {
    case 'upi':
      return p.upi === 'id' ? upiError(p.upiId) : null
    case 'card':
      if (p.card !== 'new') return cvvError(p.savedCvv)
      return (
        cardNumberError(p.number) ??
        expiryError(p.expiry, now) ??
        cvvError(p.cvv) ??
        cardNameError(p.name)
      )
    case 'netbanking':
      return p.bank ? null : 'Choose your bank.'
    case 'cod':
      return codAllowed(payable) ? null : 'Cash on delivery is only for orders under ₹5,000.'
  }
}

const maskUpi = (id: string) => id.replace(/^(.{2}).*(?=@)/, '$1••••')

/** Safe to show and to store: nothing here identifies a full card or UPI ID. */
export function paidWith(p: PayForm): string {
  switch (p.kind) {
    case 'upi':
      return p.upi === 'id' ? `UPI, ${maskUpi(p.upiId.trim())}` : `UPI, ${upiApps[p.upi]}`
    case 'card': {
      const saved = savedCards.find((c) => c.id === p.card)
      const brand = saved?.brand ?? cardBrand(p.number)
      return `${brand} card •••• ${saved?.last4 ?? digits(p.number).slice(-4)}`
    }
    case 'netbanking':
      return `Net banking, ${p.bank}`
    case 'cod':
      return 'Cash on delivery'
  }
}

import { describe, expect, it } from 'vitest'
import { addressErrors, cleanPhone, fieldError } from './address'
import { emptyPay, paidWith, payIssue, upiError, type PayForm } from './payment'

describe('address', () => {
  it('cleans up pasted phone numbers', () => {
    expect(cleanPhone('+91 98765 43210')).toBe('9876543210')
    expect(cleanPhone('098765-43210')).toBe('9876543210')
    expect(cleanPhone('9198765432')).toBe('9198765432')
  })

  it('counts digits back to you', () => {
    expect(fieldError('phone', '987654321')).toMatch(/9 digits/)
    expect(fieldError('phone', '1234567890')).toMatch(/start with 6/)
    expect(fieldError('pincode', '28400')).toMatch(/5 digits/)
    expect(fieldError('pincode', '084001')).toMatch(/never start with 0/)
    expect(fieldError('pincode', '284001')).toBeNull()
  })

  it('lists every empty field at once', () => {
    const blank = {
      label: 'Home',
      name: '',
      phone: '',
      pincode: '',
      street: '',
      city: '',
      state: '',
    }
    expect(Object.keys(addressErrors(blank))).toEqual([
      'name',
      'phone',
      'pincode',
      'street',
      'city',
      'state',
    ])
  })
})

describe('upiError', () => {
  it.each(['asha@okhdfc', 'asha.rao-1@ybl', ' 9876543210@paytm ', 'fail@upi'])('%s passes', (id) =>
    expect(upiError(id)).toBeNull(),
  )
  it.each([
    ['asha', /has an @/],
    ['asha@gmail.com', /looks like an email/],
    ['a@ybl', /both sides/],
    ['asha@@ybl', /both sides/],
    ['asha@', /both sides/],
  ])('%s gets a specific error', (id, msg) => expect(upiError(id)).toMatch(msg))
})

describe('payIssue', () => {
  const now = new Date(2026, 11, 17)
  const pay = (p: Partial<PayForm>, payable = 1000) => payIssue({ ...emptyPay, ...p }, payable, now)
  const card = {
    kind: 'card',
    card: 'new',
    number: '4111 1111 1111 1111',
    expiry: '12/28',
    cvv: '123',
    name: 'Asha Rao',
  } as const

  it('lets a complete method through', () => {
    expect(pay({})).toBeNull()
    expect(pay(card)).toBeNull()
    expect(pay({ kind: 'card', savedCvv: '123' })).toBeNull()
    expect(pay({ kind: 'netbanking', bank: 'HDFC Bank' })).toBeNull()
    expect(pay({ kind: 'cod' }, 4999)).toBeNull()
  })

  it('holds an incomplete one', () => {
    expect(pay({ upi: 'id' })).not.toBeNull()
    expect(pay({ ...card, cvv: '' })).toMatch(/3 digits/)
    expect(pay({ ...card, name: '' })).toMatch(/name/)
    expect(pay({ kind: 'card' })).not.toBeNull()
    expect(pay({ kind: 'netbanking' })).not.toBeNull()
    expect(pay({ kind: 'cod' }, 5000)).toMatch(/under ₹5,000/)
  })

  it('only describes a payment in masked form', () => {
    expect(paidWith({ ...emptyPay, ...card })).toBe('Visa card •••• 1111')
    expect(paidWith({ ...emptyPay, upi: 'id', upiId: 'asharao@okhdfc' })).toBe('UPI, as••••@okhdfc')
  })
})

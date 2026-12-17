import { describe, expect, it } from 'vitest'
import {
  cardBrand,
  cardNumberError,
  cvvError,
  expiryError,
  formatExpiry,
  groupCard,
  luhn,
} from './card'

describe('card number', () => {
  it.each([
    ['4', 'Visa'],
    ['5500', 'Mastercard'],
    ['2221', 'Mastercard'],
    ['2720', 'Mastercard'],
    ['2721', null],
    ['60', 'RuPay'],
    ['6521', 'RuPay'],
    ['508', 'RuPay'],
    ['37', null],
    ['', null],
  ])('%s is %s', (n, brand) => expect(cardBrand(n)).toBe(brand))

  it('groups in fours and stops at sixteen', () => {
    expect(groupCard('41111')).toBe('4111 1')
    expect(groupCard('4111-1111x1111 111199')).toBe('4111 1111 1111 1111')
  })

  it('runs the Luhn check', () => {
    expect(luhn('4111 1111 1111 1111')).toBe(true)
    expect(luhn('4111 1111 1111 1112')).toBe(false)
    expect(luhn('0000 0000 0000 0000')).toBe(false)
  })

  it('explains what is wrong', () => {
    expect(cardNumberError('4111 11')).toMatch(/6 digits/)
    expect(cardNumberError('3782 822463')).toMatch(/Visa, Mastercard and RuPay/)
    expect(cardNumberError('4111 1111 1111 1112')).toMatch(/doesn't add up/)
    expect(cardNumberError('6521 1111 1111 1110')).toBeNull()
  })
})

describe('expiry', () => {
  const now = new Date(2026, 11, 17)

  it.each([
    ['5', '05'],
    ['1/', '01'],
    ['122', '12/2'],
    ['1228', '12/28'],
    ['12/2028', '12/28'],
    ['12/', '12'],
  ])('formats %s as %s', (typed, shown) => expect(formatExpiry(typed)).toBe(shown))

  it('accepts this month and rejects last month', () => {
    expect(expiryError('12/26', now)).toBeNull()
    expect(expiryError('11/26', now)).toMatch(/expired/)
  })

  it('rejects months that do not exist', () => {
    expect(expiryError('13/28', now)).toMatch(/no month 13/)
    expect(expiryError('00/28', now)).toMatch(/no month 00/)
  })
})

it('wants exactly three CVV digits', () => {
  expect(cvvError('123')).toBeNull()
  expect(cvvError('12')).not.toBeNull()
})

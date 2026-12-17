import { screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { openApp } from '@/test/app'

describe('coupons', () => {
  it('splits by what fits the bag and says what is missing', () => {
    openApp('/coupons', [['sunglasses', 'smoke', 1]])
    const list = (name: string) => within(screen.getByRole('region', { name }))
    expect(list('Available').getByText('Best offer for this bag')).toBeInTheDocument()
    expect(list('Available').getByText('₹119')).toBeInTheDocument()
    expect(list('Unavailable').getByText('Add ₹200 more to unlock')).toBeInTheDocument()
    expect(list('Unavailable').getByText(/^Expired on/)).toBeInTheDocument()
  })

  it('keeps you on the page with a reason, then takes you back to the bag', async () => {
    const { user, router } = openApp('/coupons', [['hat', 'm', 1]])
    const input = screen.getByLabelText('Got a code?')
    await user.type(input, 'nope{Enter}')
    expect(screen.getByRole('alert')).toHaveTextContent("We don't have a coupon called NOPE")
    await user.clear(input)
    await user.type(input, ' pehla200 {Enter}')
    expect(router.state.location.pathname).toBe('/bag')
    const prices = within(screen.getByRole('complementary', { name: 'Price details' }))
    expect(prices.getByText('Amount payable').nextSibling).toHaveTextContent('₹799')
  })
})

describe('checkout', () => {
  const payButton = () => screen.getAllByRole('button', { name: /^Pay ₹/ })[0]!

  it('wakes the Pay button only for a complete card, and names the brand early', async () => {
    const { user } = openApp('/checkout', [['hat', 'm', 1]], 'PEHLA200')
    expect(payButton()).toHaveTextContent('Pay ₹799')
    await user.click(screen.getByRole('radio', { name: 'Card' }))
    expect(payButton()).toBeDisabled()

    await user.click(screen.getByRole('radio', { name: 'Use another card' }))
    const number = screen.getByLabelText('Card number')
    await user.type(number, '5500')
    expect(screen.getByText('Mastercard')).toBeInTheDocument()
    await user.type(number, '000000000004')
    expect(number).toHaveValue('5500 0000 0000 0004')

    await user.type(screen.getByLabelText('Expiry'), '1230')
    await user.type(screen.getByLabelText('CVV'), '123')
    expect(payButton()).toBeDisabled()
    await user.type(screen.getByLabelText('Name on card'), 'Asha Rao')
    expect(payButton()).toBeEnabled()
  })

  it('keeps the caret in place when a digit is fixed in the middle', async () => {
    const { user } = openApp('/checkout', [['hat', 'm', 1]])
    await user.click(screen.getByRole('radio', { name: 'Card' }))
    await user.click(screen.getByRole('radio', { name: 'Use another card' }))
    const number = screen.getByLabelText<HTMLInputElement>('Card number')
    await user.type(number, '41111111')
    number.setSelectionRange(2, 2)
    await user.type(number, '9', { initialSelectionStart: 2, initialSelectionEnd: 2 })
    expect(number).toHaveValue('4191 1111 1')
    expect(number.selectionStart).toBe(3)
  })

  it('switches off cash for big orders and says why', () => {
    openApp('/checkout', [['typewriter', 'hindi', 1]])
    expect(screen.getByRole('radio', { name: 'Cash on delivery' })).toBeDisabled()
    expect(
      screen.getByText('Only for orders under ₹5,000. This one is ₹12,499.'),
    ).toBeInTheDocument()
  })

  it('sends an empty bag back to the bag', () => {
    const { router } = openApp('/checkout', [])
    expect(router.state.location.pathname).toBe('/bag')
  })
})

import { expect, test, type Page } from '@playwright/test'

// The flow shouldn't depend on Unsplash being up.
test.beforeEach(({ page }) => page.route('**/images.unsplash.com/**', (r) => r.abort()))

const add = async (page: Page, name: string, variant: string) => {
  await page.getByRole('button', { name: new RegExp(`(Add to bag|Add another): ${name}`) }).click()
  const picker = page.getByRole('dialog')
  await picker.getByText(variant, { exact: true }).click()
  await picker.getByRole('button', { name: /^Add to bag for/ }).click()
  await expect(picker).toBeHidden()
}

const payable = (page: Page, amount: string) =>
  expect(page.getByText('Amount payable').locator('..').getByText(amount).first()).toBeVisible()

test('browse, coupon, failed payment, retry, success', async ({ page }) => {
  await page.goto('/')
  await add(page, 'Twin-bell alarm clock', 'Mint')
  await add(page, 'Twin-bell alarm clock', 'Red')
  await add(page, 'Brown felt fedora', 'M')
  await expect(page.getByRole('link', { name: 'Your bag, 3 items' })).toBeVisible()

  // Two clocks in different colours stay separate. 449 + 449 + 999 = 1,897.
  await page.getByRole('link', { name: /Your bag/ }).click()
  await expect(page.getByRole('heading', { name: 'Twin-bell alarm clock' })).toHaveCount(2)
  await payable(page, '₹1,897')

  await page.reload()
  await payable(page, '₹1,897')

  await page.getByRole('link', { name: /Use a coupon/ }).click()
  await page.getByLabel('Got a code?').fill('monsoon25')
  await page.keyboard.press('Enter')
  await expect(page.getByRole('alert')).toContainText('MONSOON25 expired on')
  await page.getByLabel('Got a code?').fill(' sleeper15 ')
  await page.keyboard.press('Enter')

  // 15% of 1,897 is 284.55, rounded down.
  await expect(page).toHaveURL('/bag')
  await payable(page, '₹1,613')
  await page.getByRole('link', { name: 'Go to checkout' }).click()

  const payButton = page.getByRole('button', { name: 'Pay ₹1,613' })
  await page.getByText('Enter a UPI ID').click()
  await expect(payButton).toBeDisabled()
  await page.getByLabel('UPI ID', { exact: true }).fill('fail@upi')
  await payButton.click()
  await expect(page.getByRole('alertdialog')).toContainText('Paying ₹1,613')

  const failure = page.getByRole('alert')
  await expect(failure).toContainText("didn't go through")
  await expect(page.getByLabel('UPI ID', { exact: true })).toHaveValue('fail@upi')

  await page.getByLabel('UPI ID', { exact: true }).fill('asha@okhdfc')
  await page.keyboard.press('Enter')

  await expect(page).toHaveURL('/success')
  await expect(page.getByText(/^KP-\d{6}-\d{4}$/)).toBeVisible()
  await expect(page.getByText('UPI, as••••@okhdfc')).toBeVisible()
  await expect(page.getByText('₹1,613').first()).toBeVisible()

  await page.reload()
  await expect(page.getByText(/^KP-\d{6}-\d{4}$/)).toBeVisible()

  await page.getByRole('button', { name: 'Continue shopping' }).click()
  await expect(page).toHaveURL('/')
  await expect(page.getByRole('link', { name: 'Your bag, 0 items' })).toBeVisible()
})

test('double taps and Back are ignored while paying', async ({ page }) => {
  await page.goto('/')
  await add(page, 'One left shoe', 'UK 8')
  await page.getByRole('link', { name: /Your bag/ }).click()
  await page.getByRole('link', { name: 'Go to checkout' }).click()

  // 149 + 49 delivery.
  const payButton = page.getByRole('button', { name: 'Pay ₹198' })
  await payButton.evaluate((b: HTMLButtonElement) => {
    b.click()
    b.click()
    b.click()
  })
  await page.goBack()
  await expect(page.getByText('Hold on a moment')).toBeVisible()
  await expect(page).toHaveURL('/checkout')
  await expect(page).toHaveURL('/success')

  await page.goBack()
  await expect(page.getByText('Nothing on the rack')).toBeVisible()
})

test('opening success or checkout with nothing to show is safe', async ({ page }) => {
  await page.goto('/success')
  await expect(page.getByText('No order to show yet')).toBeVisible()
  await page.goto('/checkout')
  await expect(page).toHaveURL('/bag')
})

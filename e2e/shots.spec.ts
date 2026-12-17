import { test, type Page } from '@playwright/test'
import { bag, bigBag, open, smallBag } from './seed'

const sizes = { mobile: { width: 375, height: 812 }, desktop: { width: 1440, height: 900 } }

for (const [size, viewport] of Object.entries(sizes))
  test.describe(size, () => {
    test.use({ viewport, deviceScaleFactor: 2 })

    const snap = async (page: Page, name: string) => {
      // Long enough for entrances, the train and any photos to settle.
      await page.waitForTimeout(2600)
      await page.screenshot({ path: `screenshots/${size}/${name}.png` })
    }
    const coupon = { lines: bag, coupon: 'SLEEPER15' }

    test('01 listing', async ({ page }) => {
      await open(page, '/')
      await snap(page, '01-listing')
      await page.getByText(/unclaimed things/).evaluate((e) => {
        e.scrollIntoView()
        scrollBy(0, -80)
      })
      await snap(page, '01-listing-grid')
      await page.getByRole('button', { name: 'Add to bag: Pocket transistor radio' }).click()
      await snap(page, '01-listing-variant')
    })

    test('01 no results', async ({ page }) => {
      await open(page, '/?q=submarine')
      await page.getByText('Nobody has lost').scrollIntoViewIfNeeded()
      await snap(page, '01-listing-no-results')
    })

    test('02 bag', async ({ page }) => {
      await open(page, '/bag', coupon)
      await snap(page, '02-bag')
    })

    test('02 empty bag', async ({ page }) => {
      await open(page, '/bag')
      await snap(page, '02-bag-empty')
    })

    test('03 coupons', async ({ page }) => {
      await open(page, '/coupons', { lines: bag })
      await snap(page, '03-coupons')
      await page.getByRole('heading', { name: 'Unavailable' }).evaluate((e) => {
        e.scrollIntoView()
        scrollBy(0, -90)
      })
      await snap(page, '03-coupons-unavailable')
    })

    test('03 code error', async ({ page }) => {
      await open(page, '/coupons', { lines: smallBag })
      await page.getByLabel('Got a code?').fill('PEHLA200')
      await page.keyboard.press('Enter')
      await snap(page, '03-coupons-code-error')
    })

    test('04 checkout', async ({ page }) => {
      await open(page, '/checkout', coupon)
      await snap(page, '04-checkout')
    })

    test('04 card brand', async ({ page }) => {
      await open(page, '/checkout', {
        ...coupon,
        lastPay: { kind: 'card', upi: 'gpay', card: '', bank: '' },
      })
      await page.getByLabel('Card number').fill('6521 1111 1111 1110')
      await page.getByLabel('Expiry').fill('1328')
      await page.getByLabel('CVV').fill('123')
      await page.getByLabel('Name on card').evaluate((e) => e.scrollIntoView({ block: 'center' }))
      await snap(page, '04-checkout-card')
    })

    test('04 no cash over 5,000', async ({ page }) => {
      await open(page, '/checkout', { lines: bigBag })
      await page.getByText('Cash on delivery').scrollIntoViewIfNeeded()
      await snap(page, '04-checkout-cod-disabled')
    })

    test('04 failure, 05 success', async ({ page }) => {
      await open(page, '/checkout', coupon)
      await page.getByText('Enter a UPI ID').click()
      await page.getByLabel('UPI ID', { exact: true }).fill('fail@upi')
      await page.keyboard.press('Enter')
      await page.waitForTimeout(700)
      await page.screenshot({ path: `screenshots/${size}/04-checkout-processing.png` })
      await page.getByRole('alert').waitFor()
      await snap(page, '04-checkout-failed')

      await page.getByLabel('UPI ID', { exact: true }).fill('asha@okhdfc')
      await page.keyboard.press('Enter')
      await page.waitForURL('/success')
      await snap(page, '05-success')
    })
  })

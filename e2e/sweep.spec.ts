import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { bag, open } from './seed'

const card = { lastPay: { kind: 'card', upi: 'gpay', card: '', bank: '' } }
const screens: [string, string, object][] = [
  ['listing', '/', { lines: bag }],
  ['bag', '/bag', { lines: bag, coupon: 'SLEEPER15' }],
  ['empty bag', '/bag', {}],
  ['coupons', '/coupons', { lines: bag }],
  ['checkout', '/checkout', { lines: bag, ...card }],
  ['no order', '/success', {}],
]

for (const width of [360, 768, 1024, 1440])
  for (const [name, path, state] of screens)
    test(`${name} at ${width}px fits, is accessible and keeps its footer`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' })
      await page.route('**/images.unsplash.com/**', (r) => r.abort())
      await page.setViewportSize({ width, height: 800 })
      await open(page, path, state)

      // Fades still run with reduced motion, and half-faded text fails contrast.
      await page.waitForTimeout(900)

      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
      await expect(page.getByText('Made with ❤️ by Harshraj Thakur')).toBeInViewport({ ratio: 1 })

      const { violations } = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa', 'best-practice'])
        .analyze()
      expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(' | ')}`)).toEqual(
        [],
      )
    })

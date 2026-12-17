import type { Page } from '@playwright/test'

const line = (productId: string, variantId: string, qty = 1) => ({
  id: `${productId}:${variantId}`,
  productId,
  variantId,
  qty,
})

export const bag = [line('hat', 'm'), line('backpack', 'rust', 2)]
export const smallBag = [line('umbrella', 'yellow', 2)]
export const bigBag = [line('typewriter', 'hindi')]

/** Puts the store in a known state, then opens `path`. */
export async function open(page: Page, path: string, state: object = {}) {
  await page.addInitScript((s) => {
    if (!sessionStorage.getItem('seeded'))
      localStorage.setItem('khoya-paya', JSON.stringify({ state: s, version: 1 }))
    sessionStorage.setItem('seeded', '1')
  }, state)
  await page.goto(path)
  await page.waitForFunction(() => !document.querySelector('.skeleton'))
}

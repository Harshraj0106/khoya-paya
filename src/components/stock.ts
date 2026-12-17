import type { Category } from '@/types'

/** Ticket stock per category. Written out in full so Tailwind can see the class names. */
export const stock: Record<Category, string> = {
  carry: 'bg-stock-carry',
  wear: 'bg-stock-wear',
  machines: 'bg-stock-machines',
  pastimes: 'bg-stock-pastimes',
}

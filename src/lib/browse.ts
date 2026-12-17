import type { Category, Product } from '@/types'

export const categories: { id: Category; name: string }[] = [
  { id: 'carry', name: 'Carry' },
  { id: 'wear', name: 'Wear' },
  { id: 'machines', name: 'Machines' },
  { id: 'pastimes', name: 'Pastimes' },
]

export const priceBands = [
  { id: 'under-1000', name: 'Under ₹1,000', min: 0, max: 1000 },
  { id: '1000-2500', name: '₹1,000 to ₹2,499', min: 1000, max: 2500 },
  { id: '2500-5000', name: '₹2,500 to ₹4,999', min: 2500, max: 5000 },
  { id: 'over-5000', name: '₹5,000 and up', min: 5000, max: Infinity },
]

const off = (p: Product) => 1 - p.price / p.mrp

export const sorts = [
  { id: '', name: 'As found' },
  { id: 'price-up', name: 'Price, low to high', by: (a: Product, b: Product) => a.price - b.price },
  {
    id: 'price-down',
    name: 'Price, high to low',
    by: (a: Product, b: Product) => b.price - a.price,
  },
  { id: 'discount', name: 'Biggest discount', by: (a: Product, b: Product) => off(b) - off(a) },
]

export interface View {
  cat: string
  price: string
  sort: string
  q: string
  saved: boolean
}

export function browse(all: Product[], view: View, wished: string[]) {
  const band = priceBands.find((b) => b.id === view.price)
  const words = view.q.toLowerCase().split(/\s+/).filter(Boolean)
  const by = sorts.find((s) => s.id === view.sort)?.by

  const hits = all.filter((p) => {
    const text = [p.name, p.brand, p.category, p.found, ...p.variants.map((v) => v.name)]
      .join(' ')
      .toLowerCase()
    return (
      (!view.cat || p.category === view.cat) &&
      (!band || (p.price >= band.min && p.price < band.max)) &&
      (!view.saved || wished.includes(p.id)) &&
      words.every((w) => text.includes(w))
    )
  })
  return by ? hits.toSorted(by) : hits
}

import { describe, expect, it } from 'vitest'
import { browse, type View } from './browse'
import data from '@/data/products.json'
import type { Product } from '@/types'

const all = data as Product[]
const see = (v: Partial<View>, wished: string[] = []) =>
  browse(all, { cat: '', price: '', sort: '', q: '', saved: false, ...v }, wished)

describe('browse', () => {
  it('sorts by price both ways and by discount', () => {
    expect(see({ sort: 'price-up' })[0]?.id).toBe('shoe')
    expect(see({ sort: 'price-down' })[0]?.id).toBe('typewriter')
    expect(see({ sort: 'discount' })[0]?.id).toBe('shoe')
  })

  it('puts every product in exactly one price band', () => {
    const n = ['under-1000', '1000-2500', '2500-5000', 'over-5000'].map(
      (price) => see({ price }).length,
    )
    expect(n.reduce((a, b) => a + b)).toBe(all.length)
  })

  it('combines filters and searches names, brands, variants and where it was found', () => {
    expect(see({ cat: 'wear', price: 'under-1000' }).map((p) => p.id)).toEqual([
      'sunglasses',
      'hat',
      'shoe',
    ])
    expect(see({ q: ' RAD yellow ' }).map((p) => p.id)).toEqual(['radio'])
    expect(see({ q: 'lonavala' }).map((p) => p.id)).toEqual(['hat'])
    expect(see({ q: 'submarine' })).toEqual([])
  })

  it('narrows to saved items', () => {
    expect(see({ saved: true }, ['clock']).map((p) => p.id)).toEqual(['clock'])
  })
})

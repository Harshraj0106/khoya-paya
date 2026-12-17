import { motion, useReducedMotion } from 'framer-motion'
import { create } from 'zustand'
import type { Category } from '@/types'
import { stock } from './stock'

interface Flight {
  id: number
  x: number
  y: number
  category: Category
}

const useFlights = create<{ list: Flight[] }>()(() => ({ list: [] }))
let next = 1

/** Sends a little ticket from `el` to the bag icon. */
export function flyToBag(el: Element, category: Category) {
  const r = el.getBoundingClientRect()
  const f = { id: next++, x: r.x + r.width / 2, y: r.y + r.height / 2, category }
  useFlights.setState((s) => ({ list: [...s.list, f] }))
}

const land = (id: number) =>
  useFlights.setState((s) => ({ list: s.list.filter((f) => f.id !== id) }))

export function FlyingTickets() {
  const list = useFlights((s) => s.list)
  const still = useReducedMotion()
  const bag = document.getElementById('bag-link')?.getBoundingClientRect()
  if (still || !bag) return null

  return list.map((f) => (
    <motion.span
      key={f.id}
      aria-hidden
      className={`pointer-events-none fixed top-0 left-0 z-50 h-7 w-12 rounded-tag border-2 border-ink ${stock[f.category]}`}
      initial={{ x: f.x - 24, y: f.y - 14, rotate: 0 }}
      animate={{
        x: bag.x - 2,
        y: [f.y - 14, Math.min(f.y, bag.y) - 10, bag.y + 8],
        rotate: -200,
        scale: [1, 1.15, 0.35],
      }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
      onAnimationComplete={() => land(f.id)}
    />
  ))
}

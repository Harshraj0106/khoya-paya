import type { ReactNode } from 'react'

/** Draws on a 200 × 200 board. The argument is the colour of the chosen variant, if it has one. */
export type Drawing = (colour?: string) => ReactNode

import * as carry from './carry'
import * as machines from './machines'
import * as pastimes from './pastimes'
import type { Drawing } from './types'
import * as wear from './wear'

const drawings: Record<string, Drawing> = { ...carry, ...wear, ...machines, ...pastimes }

interface Props {
  id: string
  colour?: string
  label?: string
}

/** Stands in whenever a photo can't load, so a card is never an empty box. */
export function ProductArt({ id, colour, label }: Props) {
  return (
    <svg
      viewBox="0 0 200 200"
      className="size-full p-[9%] [--ink:var(--color-ink)]"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={!label}
    >
      {drawings[id]?.(colour)}
    </svg>
  )
}

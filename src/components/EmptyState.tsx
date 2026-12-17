import type { ReactNode } from 'react'

/** A luggage rack with nothing on it but a blank tag. */
const EmptyRack = () => (
  <svg viewBox="0 0 320 170" className="mx-auto w-full max-w-80" aria-hidden>
    <path d="M30 30v34M290 30v34" stroke="var(--color-ink)" strokeWidth="8" />
    <path
      d="M14 62h292M22 78h276"
      stroke="var(--color-ink)"
      strokeWidth="7"
      strokeLinecap="round"
    />
    <path
      d="M62 78v16q0 9 9 9M248 78v16q0 9 9 9"
      fill="none"
      stroke="var(--color-ink)"
      strokeWidth="5"
      strokeLinecap="round"
    />
    <g className="origin-[160px_78px] animate-[sway_3.5s_ease-in-out_infinite_alternate]">
      <path d="M160 78v26" stroke="var(--color-ink)" strokeWidth="3" />
      <path d="M142 104h36l10 12v44h-56v-44z" fill="var(--color-stock-wear)" />
      <circle cx="160" cy="115" r="5" fill="var(--color-paper)" />
      <path d="M143 134h34M143 146h20" stroke="var(--color-ink)" strokeWidth="3.5" opacity=".35" />
    </g>
  </svg>
)

interface Props {
  title: string
  /** Use h1 when this is the whole screen. */
  as?: 'h1' | 'h2'
  children: ReactNode
  action: ReactNode
}

export const EmptyState = ({ title, as: Title = 'h2', children, action }: Props) => (
  <section className="mx-auto max-w-md px-4 py-12 text-center">
    <EmptyRack />
    <Title className="mt-6 font-sign text-head">{title}</Title>
    <p className="mt-2 mb-6 text-lead text-soft">{children}</p>
    {action}
  </section>
)

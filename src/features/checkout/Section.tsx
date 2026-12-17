import type { ReactNode } from 'react'

interface Props {
  title: string
  action?: ReactNode
  children: ReactNode
}

/** Plain white, thin yellow rule. Checkout keeps its voice down. */
export const Section = ({ title, action, children }: Props) => (
  <section aria-label={title} className="border-t-4 border-board pt-4 pb-8">
    <div className="mb-3 flex min-h-11 items-center justify-between gap-4">
      <h2 className="text-title font-bold">{title}</h2>
      {action}
    </div>
    {children}
  </section>
)

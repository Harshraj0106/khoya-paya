import type { ReactNode } from 'react'
import { rupees } from '@/lib/money'

interface Props {
  payable: number
  /** Sits under the amount: a link or a button that opens the full breakdown. */
  note: ReactNode
  children: ReactNode
}

/** Phone and tablet summary. Rests on top of the footer, so neither covers the other. */
export const ActionBar = ({ payable, note, children }: Props) => (
  <div
    data-bar
    className="fixed inset-x-0 bottom-(--foot) z-30 flex h-21 items-center justify-between gap-4 border-t-[3px] border-ink bg-white px-4 sm:px-8 lg:hidden print:hidden"
  >
    <div>
      <p className="money text-title leading-none font-bold">
        <span className="sr-only">Amount payable </span>
        {rupees(payable)}
      </p>
      {note}
    </div>
    {children}
  </div>
)

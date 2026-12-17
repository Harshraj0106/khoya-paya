import type { InputHTMLAttributes, ReactNode } from 'react'
import { cx } from '@/lib/cx'

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  children: ReactNode
}

/** A real radio with a big target around it. */
export const RadioCard = ({ children, className, disabled, ...rest }: Props) => (
  <label
    className={cx(
      'flex min-h-12 items-center gap-3 rounded-tag border-2 border-line bg-white px-3 py-2 has-checked:border-coach has-checked:bg-sky/35 has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-coach',
      disabled && 'cursor-not-allowed text-soft',
      className,
    )}
  >
    <input
      type="radio"
      disabled={disabled}
      className="size-5 shrink-0 accent-coach focus-visible:shadow-none focus-visible:outline-none"
      {...rest}
    />
    <span className="min-w-0 flex-1">{children}</span>
  </label>
)

import type { ButtonHTMLAttributes } from 'react'
import { cx } from '@/lib/cx'

const looks = {
  solid:
    'bg-coach text-white hover:bg-coach-deep disabled:bg-line disabled:text-soft disabled:hover:bg-line',
  outline: 'border-2 border-ink bg-white text-ink hover:bg-ink hover:text-white',
  quiet: 'text-coach underline decoration-2 underline-offset-4 hover:text-coach-deep',
}

/** Shared with links that should look like buttons. */
export const buttonClass = (look: keyof typeof looks = 'solid', extra?: string) =>
  cx(
    'wide inline-flex min-h-11 items-center justify-center gap-2 rounded-tag font-semibold transition-colors duration-150 disabled:cursor-not-allowed',
    look !== 'quiet' && 'px-5 py-2.5 active:translate-y-px',
    looks[look],
    extra,
  )

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  look?: keyof typeof looks
}

export const Button = ({ look, className, type = 'button', ...rest }: Props) => (
  <button type={type} className={buttonClass(look, className)} {...rest} />
)

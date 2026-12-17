import { useId, useState, type InputHTMLAttributes, type ReactNode, type Ref } from 'react'
import { cx } from '@/lib/cx'

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  error: string | null | undefined
  /** Show the error even if the field was never touched, after a failed submit. */
  force?: boolean
  hint?: string
  badge?: ReactNode
  ref?: Ref<HTMLInputElement>
}

/** Waits until you leave the field before complaining, and stops as soon as it's fixed. */
export function Field({ label, error, force, hint, badge, className, onBlur, ...rest }: Props) {
  const id = useId()
  const [left, setLeft] = useState(false)
  const shown = (force || (left && !!rest.value)) && error

  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1 block font-semibold">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          aria-invalid={!!shown}
          aria-describedby={`${id}-note`}
          onBlur={(e) => {
            setLeft(true)
            onBlur?.(e)
          }}
          className={cx(
            'money min-h-12 w-full rounded-tag border-2 border-edge bg-white px-3 text-lead placeholder:text-soft aria-invalid:border-signal',
            !!badge && 'pr-28',
          )}
          {...rest}
        />
        {badge && <span className="absolute top-1/2 right-3 -translate-y-1/2">{badge}</span>}
      </div>
      <p
        id={`${id}-note`}
        aria-live="polite"
        className={cx(
          'mt-1 text-note empty:hidden',
          shown ? 'font-semibold text-signal' : 'text-soft',
        )}
      >
        {shown || hint}
      </p>
    </div>
  )
}

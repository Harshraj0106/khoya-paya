import type { SelectHTMLAttributes } from 'react'
import { cx } from '@/lib/cx'
import { Icon } from './icons'

interface Props extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string
  options: { id: string; name: string }[]
}

/** Native select in our clothes. It already does keyboard, screen reader and mobile wheel. */
export const Select = ({ label, options, className, ...rest }: Props) => (
  <label className={cx('relative block', className)}>
    <span className="sr-only">{label}</span>
    <select
      className="min-h-11 w-full appearance-none truncate rounded-tag border-2 border-edge bg-white pr-9 pl-3 font-medium"
      {...rest}
    >
      {options.map((o) => (
        <option key={o.id} value={o.id}>
          {o.name}
        </option>
      ))}
    </select>
    <Icon
      name="down"
      className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2"
    />
  </label>
)

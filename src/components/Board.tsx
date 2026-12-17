import { cx } from '@/lib/cx'

interface Props {
  hindi: string
  title: string
  className?: string
}

/** A small station nameboard. Used as the title of a screen and for nothing else. */
export const Board = ({ hindi, title, className }: Props) => (
  <h1
    className={cx(
      'inline-flex flex-wrap items-baseline gap-x-4 rounded-tag border-[3px] border-ink bg-board px-5 pt-2.5 pb-1.5 font-sign text-head sm:text-plate',
      className,
    )}
  >
    <span lang="hi" aria-hidden>
      {hindi}
    </span>
    <span>{title}</span>
  </h1>
)

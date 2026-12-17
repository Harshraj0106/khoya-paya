import { cx } from '@/lib/cx'

const stops = ['Shop', 'Bag', 'Coupons', 'Checkout', 'Order placed'] as const

/** The line map. Only appears from Bag onwards, where the shopper is actually travelling. */
export function Route({ at }: { at: (typeof stops)[number] }) {
  const here = stops.indexOf(at)
  return (
    <ol aria-label="Your progress" className="flex pt-5 print:hidden">
      {stops.map((s, i) => (
        <li
          key={s}
          aria-current={i === here ? 'step' : undefined}
          className={cx(
            'relative flex-1 text-center text-note last:before:hidden before:absolute before:top-[9px] before:left-1/2 before:h-1 before:w-full',
            i < here ? 'before:bg-ink' : 'before:bg-line',
          )}
        >
          <span
            className={cx(
              'relative mx-auto mb-1 block size-[22px] rounded-full border-4',
              i === here
                ? 'border-ink bg-board'
                : i < here
                  ? 'border-ink bg-white'
                  : 'border-line bg-white',
            )}
          />
          <span className={i === here ? 'font-bold' : 'text-soft max-sm:sr-only'}>{s}</span>
        </li>
      ))}
    </ol>
  )
}

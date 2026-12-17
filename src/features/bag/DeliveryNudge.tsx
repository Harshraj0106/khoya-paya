import { rupees } from '@/lib/money'
import { FREE_FROM } from '@/lib/pricing'

/** A coach rolling towards the free delivery stop. */
export function DeliveryNudge({ gap }: { gap: number }) {
  const done = Math.min(100, ((FREE_FROM - gap) / FREE_FROM) * 100)
  return (
    <div className="rounded-slip bg-sky px-4 pt-3 pb-4">
      <p role="status" className="font-semibold">
        {gap ? `Add ${rupees(gap)} more for free delivery` : 'Delivery is free on this order'}
      </p>
      <div aria-hidden className="relative mt-4 h-1 rounded-full bg-white">
        <div
          className="h-full rounded-full bg-ink transition-[width] duration-700 ease-brake"
          style={{ width: `${done}%` }}
        />
        <span className="absolute -top-1.5 -right-0.5 size-4 rounded-full border-[3px] border-ink bg-white" />
        <span
          className="absolute -top-3 flex h-4 w-9 -translate-x-full items-center justify-evenly rounded-[4px] bg-coach transition-[left] duration-700 ease-brake"
          style={{ left: `max(2.25rem, ${done}%)` }}
        >
          <i className="size-1.5 bg-white" />
          <i className="size-1.5 bg-white" />
          <i className="size-1.5 bg-white" />
        </span>
      </div>
    </div>
  )
}

import { Icon } from './icons'

interface Props {
  qty: number
  max: number
  /** What is being counted, for screen readers. */
  of: string
  set: (n: number) => void
}

export const Stepper = ({ qty, max, of, set }: Props) => (
  <div
    role="group"
    aria-label={`Quantity of ${of}`}
    className="inline-flex items-center rounded-tag border-2 border-ink"
  >
    <button
      aria-label="One less"
      disabled={qty <= 1}
      onClick={() => set(qty - 1)}
      className="grid size-11 place-items-center rounded-tag hover:bg-sky disabled:cursor-not-allowed disabled:text-edge disabled:hover:bg-transparent"
    >
      <Icon name="minus" className="size-4" />
    </button>
    <span aria-live="polite" className="money w-7 text-center text-lead font-bold">
      {qty}
    </span>
    <button
      aria-label="One more"
      disabled={qty >= max}
      onClick={() => set(qty + 1)}
      className="grid size-11 place-items-center rounded-tag hover:bg-sky disabled:cursor-not-allowed disabled:text-edge disabled:hover:bg-transparent"
    >
      <Icon name="plus" className="size-4" />
    </button>
  </div>
)

import { Icon } from '@/components/icons'
import { Select } from '@/components/Select'
import { stock } from '@/components/stock'
import { categories, priceBands, sorts, type View } from '@/lib/browse'
import { cx } from '@/lib/cx'

interface Props {
  view: View
  set: (key: keyof View, value: string) => void
}

export const Filters = ({ view, set }: Props) => (
  <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
    <div
      role="group"
      aria-label="Category"
      className="-mx-4 flex gap-2 overflow-x-auto px-4 py-1.5 [scrollbar-width:none] sm:mx-0 sm:px-0"
    >
      {[{ id: '', name: 'Everything' } as const, ...categories].map((c) => {
        const on = view.cat === c.id
        return (
          <button
            key={c.id}
            aria-pressed={on}
            onClick={() => set('cat', c.id)}
            className={cx(
              'ticket-cut min-h-11 shrink-0 rounded-tag px-6 font-semibold [--r:6px] focus-visible:underline focus-visible:decoration-[3px] focus-visible:underline-offset-4',
              on ? 'bg-ink text-white' : c.id ? stock[c.id] : 'bg-line',
            )}
          >
            {c.name}
          </button>
        )
      })}
    </div>

    <div className="grid grid-cols-2 gap-2 sm:grid-cols-[1fr_auto_auto]">
      <label className="relative col-span-2 block sm:col-span-1">
        <span className="sr-only">Search lost items</span>
        <Icon
          name="search"
          className="pointer-events-none absolute top-3 left-3 size-5 text-soft"
        />
        <input
          type="search"
          value={view.q}
          onChange={(e) => set('q', e.target.value)}
          placeholder="What did you lose?"
          enterKeyHint="search"
          className="min-h-11 w-full rounded-tag border-2 border-edge bg-white pr-3 pl-10 placeholder:text-soft xl:w-64"
        />
      </label>
      <Select
        label="Price"
        value={view.price}
        onChange={(e) => set('price', e.target.value)}
        options={[{ id: '', name: 'Any price' }, ...priceBands]}
      />
      <Select
        label="Sort by"
        value={view.sort}
        onChange={(e) => set('sort', e.target.value)}
        options={sorts}
      />
    </div>
  </div>
)

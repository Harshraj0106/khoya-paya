import { useState } from 'react'
import { RadioCard } from '@/components/RadioCard'
import { Icon } from '@/components/icons'
import banks from '@/data/banks.json'

interface Props {
  bank: string
  set: (bank: string) => void
}

const popular = banks.filter((b) => 'short' in b) as { name: string; short: string }[]

export function BankFields({ bank, set }: Props) {
  const [q, setQ] = useState('')
  const hits = banks.filter((b) =>
    `${b.name} ${'short' in b ? b.short : ''}`.toLowerCase().includes(q.trim().toLowerCase()),
  )

  return (
    <div>
      <fieldset>
        <legend className="mb-2 font-semibold">Popular banks</legend>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {popular.map((b) => (
            <RadioCard
              key={b.name}
              name="popular-bank"
              aria-label={b.name}
              checked={bank === b.name}
              onChange={() => set(b.name)}
            >
              {b.short}
            </RadioCard>
          ))}
        </div>
      </fieldset>

      <fieldset className="mt-5">
        <legend className="mb-2 font-semibold">All {banks.length} banks</legend>
        <label className="relative block">
          <span className="sr-only">Search banks</span>
          <Icon
            name="search"
            className="pointer-events-none absolute top-3.5 left-3 size-5 text-soft"
          />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            // Enter here means "search", not "pay".
            onKeyDown={(e) => e.key === 'Enter' && e.preventDefault()}
            placeholder="Search by name"
            className="min-h-12 w-full rounded-tag border-2 border-edge pr-3 pl-10 placeholder:text-soft"
          />
        </label>
        <div className="mt-2 max-h-60 overflow-y-auto rounded-tag border-2 border-line p-1">
          {hits.map((b) => (
            <label
              key={b.name}
              className="flex min-h-11 items-center gap-3 rounded-tag px-2 hover:bg-paper has-checked:bg-sky/50 has-checked:font-semibold has-focus-visible:outline-3 has-focus-visible:-outline-offset-3 has-focus-visible:outline-coach"
            >
              <input
                type="radio"
                name="all-banks"
                checked={bank === b.name}
                onChange={() => set(b.name)}
                className="size-5 accent-coach focus-visible:shadow-none focus-visible:outline-none"
              />
              {b.name}
            </label>
          ))}
          {!hits.length && (
            <p role="status" className="p-3 text-soft">
              No bank called “{q.trim()}”. Try a shorter part of the name.
            </p>
          )}
        </div>
      </fieldset>
    </div>
  )
}

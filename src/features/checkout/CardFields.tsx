import { useLayoutEffect, useRef } from 'react'
import { Field } from '@/components/Field'
import { RadioCard } from '@/components/RadioCard'
import {
  cardBrand,
  cardNameError,
  cardNumberError,
  cvvError,
  digits,
  expiryError,
  formatExpiry,
  groupCard,
} from '@/lib/card'
import { savedCards, type PayForm } from '@/lib/payment'
import { useShop } from '@/store/shop'

interface Props {
  pay: PayForm
  set: (p: Partial<PayForm>) => void
}

const Badge = ({ brand }: { brand: string }) => (
  <span className="rounded-tag bg-ink px-2 pt-1 pb-0.5 text-note font-bold text-white">
    {brand}
  </span>
)

function CardNumber({ pay, set }: Props) {
  const input = useRef<HTMLInputElement>(null)
  const caret = useRef<number | null>(null)
  const brand = cardBrand(pay.number)

  // Regrouping moves the caret to the end. Put it back after the same digit it was on.
  useLayoutEffect(() => {
    if (caret.current === null) return
    let seen = 0
    let at = 0
    while (seen < caret.current && at < pay.number.length) if (/\d/.test(pay.number[at++]!)) seen++
    input.current?.setSelectionRange(at, at)
    caret.current = null
  }, [pay.number])

  return (
    <Field
      ref={input}
      label="Card number"
      inputMode="numeric"
      autoComplete="cc-number"
      placeholder="1234 5678 9012 3456"
      value={pay.number}
      error={cardNumberError(pay.number)}
      badge={<span role="status">{brand && <Badge brand={brand} />}</span>}
      onChange={(e) => {
        const typed = e.target.value
        caret.current = digits(typed.slice(0, e.target.selectionStart ?? typed.length)).length
        set({ number: groupCard(typed) })
      }}
      className="col-span-2"
    />
  )
}

const cvvProps = {
  label: 'CVV',
  type: 'password',
  inputMode: 'numeric',
  autoComplete: 'cc-csc',
  placeholder: '•••',
} as const

const threeDigits = (s: string) => digits(s).slice(0, 3)

export function CardFields({ pay, set }: Props) {
  const spot = useShop((s) => s.addresses.find((a) => a.id === s.addressId)?.name)

  return (
    <div className="grid gap-3">
      <p className="rounded-tag bg-paper px-3 py-2 text-note">
        This is a demo, so please don't type a real card.{' '}
        <b className="money">4111 1111 1111 1111</b> always works and{' '}
        <b className="money">4000 0000 0000 0002</b> always fails.
      </p>
      <fieldset className="grid gap-2">
        <legend className="sr-only">Which card</legend>
        {savedCards.map((c) => (
          <div key={c.id}>
            <RadioCard
              name="card"
              checked={pay.card === c.id}
              onChange={() => set({ card: c.id, savedCvv: '' })}
            >
              <span className="flex items-center justify-between gap-3">
                <span>
                  <span className="money block font-semibold">
                    <span className="sr-only">{c.brand} card ending </span>
                    <span aria-hidden>•••• •••• •••• </span>
                    {c.last4}
                  </span>
                  <span className="block text-note text-soft">
                    {c.bank}, expires {c.expiry}
                  </span>
                </span>
                <Badge brand={c.brand} />
              </span>
            </RadioCard>
            {pay.card === c.id && (
              <Field
                {...cvvProps}
                className="mt-3 mb-2 ml-11 w-32"
                value={pay.savedCvv}
                error={cvvError(pay.savedCvv)}
                onChange={(e) => set({ savedCvv: threeDigits(e.target.value) })}
              />
            )}
          </div>
        ))}
        <RadioCard name="card" checked={pay.card === 'new'} onChange={() => set({ card: 'new' })}>
          <span className="font-semibold">Use another card</span>
        </RadioCard>
      </fieldset>

      {pay.card === 'new' && (
        <div className="grid grid-cols-2 gap-4 pt-1">
          <CardNumber pay={pay} set={set} />
          <Field
            label="Expiry"
            inputMode="numeric"
            autoComplete="cc-exp"
            placeholder="MM/YY"
            value={pay.expiry}
            error={expiryError(pay.expiry)}
            onChange={(e) => set({ expiry: formatExpiry(e.target.value) })}
          />
          <Field
            {...cvvProps}
            value={pay.cvv}
            error={cvvError(pay.cvv)}
            onChange={(e) => set({ cvv: threeDigits(e.target.value) })}
          />
          <Field
            label="Name on card"
            autoComplete="cc-name"
            autoCapitalize="words"
            placeholder={spot}
            value={pay.name}
            error={cardNameError(pay.name)}
            onChange={(e) => set({ name: e.target.value })}
            className="col-span-2"
          />
        </div>
      )}
    </div>
  )
}

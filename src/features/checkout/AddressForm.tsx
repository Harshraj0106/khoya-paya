import { useRef, useState, type FormEvent } from 'react'
import { Button } from '@/components/Button'
import { Field } from '@/components/Field'
import { RadioCard } from '@/components/RadioCard'
import { Select } from '@/components/Select'
import { states } from '@/data/states'
import { addressErrors, cleanPhone, type Draft } from '@/lib/address'
import type { Address } from '@/types'

const blank: Draft = {
  label: 'Home',
  name: '',
  phone: '',
  pincode: '',
  street: '',
  city: '',
  state: '',
}

interface Props {
  save: (a: Address) => void
  cancel: () => void
}

export function AddressForm({ save, cancel }: Props) {
  const [draft, setDraft] = useState(blank)
  const [tried, setTried] = useState(false)
  const form = useRef<HTMLFormElement>(null)
  const errors = addressErrors(draft)

  const set = (key: keyof Draft, value: string) => setDraft((d) => ({ ...d, [key]: value }))
  const bind = (key: keyof Draft) => ({
    value: draft[key],
    error: errors[key],
    force: tried,
    onChange: (e: { target: { value: string } }) => set(key, e.target.value),
  })

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (Object.keys(errors).length) {
      setTried(true)
      // After the errors have rendered, take them to the first one.
      requestAnimationFrame(() =>
        form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus(),
      )
      return
    }
    save({
      ...draft,
      id: crypto.randomUUID(),
      name: draft.name.trim(),
      street: draft.street.trim(),
      city: draft.city.trim(),
      phone: cleanPhone(draft.phone),
    })
  }

  return (
    <form ref={form} noValidate onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
      <Field label="Full name" autoComplete="name" className="sm:col-span-2" {...bind('name')} />
      <Field
        label="Mobile number"
        type="tel"
        inputMode="tel"
        autoComplete="tel-national"
        {...bind('phone')}
      />
      <Field
        label="Pincode"
        inputMode="numeric"
        autoComplete="postal-code"
        {...bind('pincode')}
        onChange={(e) => set('pincode', e.target.value.replace(/\D/g, '').slice(0, 6))}
      />
      <Field
        label="Flat or house number, street"
        autoComplete="street-address"
        className="sm:col-span-2"
        {...bind('street')}
      />
      <Field label="City or town" autoComplete="address-level2" {...bind('city')} />
      <div>
        <p aria-hidden className="mb-1 font-semibold">
          State
        </p>
        <Select
          label="State"
          autoComplete="address-level1"
          aria-invalid={tried && !!errors.state}
          aria-describedby="state-error"
          value={draft.state}
          onChange={(e) => set('state', e.target.value)}
          options={[{ id: '', name: 'Pick a state' }, ...states.map((s) => ({ id: s, name: s }))]}
        />
        <p id="state-error" className="mt-1 text-note font-semibold text-signal empty:hidden">
          {tried && errors.state}
        </p>
      </div>
      <fieldset className="sm:col-span-2">
        <legend className="mb-1 font-semibold">Save as</legend>
        <div className="grid grid-cols-3 gap-2">
          {['Home', 'Work', 'Other'].map((l) => (
            <RadioCard
              key={l}
              name="label"
              checked={draft.label === l}
              onChange={() => set('label', l)}
            >
              {l}
            </RadioCard>
          ))}
        </div>
      </fieldset>
      <div className="flex gap-3 sm:col-span-2">
        <Button type="submit" className="flex-1">
          Save and deliver here
        </Button>
        <Button look="outline" onClick={cancel}>
          Cancel
        </Button>
      </div>
    </form>
  )
}

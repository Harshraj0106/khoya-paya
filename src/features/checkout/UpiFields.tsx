import { Field } from '@/components/Field'
import { RadioCard } from '@/components/RadioCard'
import { upiApps, upiError, type PayForm, type UpiApp } from '@/lib/payment'

interface Props {
  pay: PayForm
  set: (p: Partial<PayForm>) => void
}

export const UpiFields = ({ pay, set }: Props) => (
  <div>
    <fieldset className="grid gap-2 sm:grid-cols-2">
      <legend className="sr-only">UPI app</legend>
      {(Object.keys(upiApps) as UpiApp[]).map((app) => (
        <RadioCard
          key={app}
          name="upi"
          checked={pay.upi === app}
          onChange={() => set({ upi: app })}
        >
          {upiApps[app]}
        </RadioCard>
      ))}
      <RadioCard name="upi" checked={pay.upi === 'id'} onChange={() => set({ upi: 'id' })}>
        Enter a UPI ID
      </RadioCard>
    </fieldset>
    {pay.upi === 'id' && (
      <Field
        label="UPI ID"
        className="mt-4"
        inputMode="email"
        autoComplete="off"
        autoCapitalize="none"
        spellCheck={false}
        placeholder="asha@okhdfc"
        hint="To see a payment fail, use fail@upi."
        value={pay.upiId}
        error={upiError(pay.upiId)}
        onChange={(e) => set({ upiId: e.target.value.replace(/\s/g, '') })}
      />
    )}
  </div>
)

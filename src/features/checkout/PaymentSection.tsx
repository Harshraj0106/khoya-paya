import type { ReactNode } from 'react'
import { cx } from '@/lib/cx'
import { rupees } from '@/lib/money'
import type { PayForm } from '@/lib/payment'
import { COD_BELOW, codAllowed } from '@/lib/pricing'
import type { PayKind } from '@/types'
import { BankFields } from './BankFields'
import { CardFields } from './CardFields'
import { Section } from './Section'
import { UpiFields } from './UpiFields'

interface Props {
  pay: PayForm
  set: (p: Partial<PayForm>) => void
  payable: number
}

interface Method {
  kind: PayKind
  name: string
  note: string
  off?: boolean
  fields: ReactNode
}

export function PaymentSection({ pay, set, payable }: Props) {
  const cod = codAllowed(payable)
  const methods: Method[] = [
    {
      kind: 'upi',
      name: 'UPI',
      note: 'Google Pay, PhonePe, Paytm or any UPI ID',
      fields: <UpiFields pay={pay} set={set} />,
    },
    {
      kind: 'card',
      name: 'Card',
      note: 'Visa, Mastercard and RuPay',
      fields: <CardFields pay={pay} set={set} />,
    },
    {
      kind: 'netbanking',
      name: 'Net banking',
      note: pay.bank || 'Pick your bank',
      fields: <BankFields bank={pay.bank} set={(bank) => set({ bank })} />,
    },
    {
      kind: 'cod',
      name: 'Cash on delivery',
      note: cod
        ? 'Keep the exact amount ready if you can'
        : `Only for orders under ${rupees(COD_BELOW)}. This one is ${rupees(payable)}.`,
      off: !cod,
      fields: <p>Pay {rupees(payable)} in cash when the parcel reaches you.</p>,
    },
  ]

  return (
    <Section title="Pay with">
      <fieldset className="divide-y-2 divide-line rounded-slip border-2 border-line">
        <legend className="sr-only">Payment method</legend>
        {methods.map((m) => {
          const on = pay.kind === m.kind && !m.off
          return (
            <div key={m.kind}>
              <label
                className={cx(
                  'flex min-h-16 items-center gap-3 rounded-slip px-4 py-3 has-focus-visible:outline-3 has-focus-visible:-outline-offset-3 has-focus-visible:outline-coach',
                  m.off && 'cursor-not-allowed text-soft',
                )}
              >
                <input
                  type="radio"
                  name="method"
                  aria-labelledby={`${m.kind}-name`}
                  aria-describedby={`${m.kind}-note`}
                  disabled={m.off}
                  checked={on}
                  onChange={() => set({ kind: m.kind })}
                  className="size-5 accent-coach focus-visible:shadow-none focus-visible:outline-none"
                />
                <span>
                  <span id={`${m.kind}-name`} className="block text-lead leading-snug font-bold">
                    {m.name}
                  </span>
                  <span id={`${m.kind}-note`} className="block text-note text-soft">
                    {m.note}
                  </span>
                </span>
              </label>
              {on && <div className="px-4 pt-1 pb-5 sm:pl-12">{m.fields}</div>}
            </div>
          )
        })}
      </fieldset>
    </Section>
  )
}

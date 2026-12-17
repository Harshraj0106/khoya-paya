import { useCallback, useState } from 'react'
import { Button } from '@/components/Button'
import { RadioCard } from '@/components/RadioCard'
import { Sheet } from '@/components/Sheet'
import { spokenPhone } from '@/lib/address'
import { useShop } from '@/store/shop'
import type { Address } from '@/types'
import { AddressForm } from './AddressForm'
import { Section } from './Section'

const Lines = ({ a }: { a: Address }) => (
  <>
    <span className="block font-bold">
      {a.name}, {a.label.toLowerCase()}
    </span>
    <span className="block">
      {a.street}, {a.city}, {a.state} <span className="money">{a.pincode}</span>
    </span>
    <span className="money block text-soft">+91 {spokenPhone(a.phone)}</span>
  </>
)

export function AddressSection({ address }: { address: Address }) {
  const addresses = useShop((s) => s.addresses)
  const { pickAddress, saveAddress } = useShop.getState()
  const [mode, setMode] = useState<'closed' | 'list' | 'new'>('closed')
  const close = useCallback(() => setMode('closed'), [])

  return (
    <Section
      title="Deliver to"
      action={
        <Button look="quiet" onClick={() => setMode('list')} aria-haspopup="dialog">
          Change address
        </Button>
      }
    >
      <p>
        <Lines a={address} />
      </p>

      <Sheet
        open={mode !== 'closed'}
        close={close}
        title={mode === 'new' ? 'Add an address' : 'Where should it go?'}
      >
        {mode === 'new' ? (
          <AddressForm
            cancel={() => setMode('list')}
            save={(a) => {
              saveAddress(a)
              close()
            }}
          />
        ) : (
          <div className="grid gap-3">
            <fieldset className="grid gap-3">
              <legend className="sr-only">Saved addresses</legend>
              {addresses.map((a) => (
                <RadioCard
                  key={a.id}
                  name="address"
                  checked={a.id === address.id}
                  onChange={() => pickAddress(a.id)}
                >
                  <Lines a={a} />
                </RadioCard>
              ))}
            </fieldset>
            <Button onClick={close}>Deliver here</Button>
            <Button look="outline" onClick={() => setMode('new')}>
              Add a new address
            </Button>
          </div>
        )}
      </Sheet>
    </Section>
  )
}

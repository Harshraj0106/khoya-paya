import { useCallback, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { ActionBar } from '@/components/ActionBar'
import { Button } from '@/components/Button'
import { Icon } from '@/components/icons'
import { Route } from '@/components/Route'
import { Sheet } from '@/components/Sheet'
import { AddressSection } from '@/features/checkout/AddressSection'
import { Failure } from '@/features/checkout/Failure'
import { PaymentSection } from '@/features/checkout/PaymentSection'
import { Processing } from '@/features/checkout/Processing'
import { SlotSection } from '@/features/checkout/SlotSection'
import { Summary } from '@/features/checkout/Summary'
import { usePlaceOrder } from '@/features/checkout/usePlaceOrder'
import { rupees } from '@/lib/money'
import { emptyPay, payIssue, type PayForm } from '@/lib/payment'
import { codAllowed } from '@/lib/pricing'
import { useShop } from '@/store/shop'
import { useBag } from '@/store/useBag'

/** Starts on whatever they used last time. */
function startingPay(): PayForm {
  const last = useShop.getState().lastPay
  return last ? { ...emptyPay, ...last, card: last.card || 'new' } : emptyPay
}

export function Checkout() {
  const { status, items, coupon, totals } = useBag()
  const address = useShop((s) => s.addresses.find((a) => a.id === s.addressId) ?? s.addresses[0]!)
  const [form, setForm] = useState(startingPay)
  const [slot, setSlot] = useState({ day: 0, window: 0 })
  const [details, setDetails] = useState(false)
  const close = useCallback(() => setDetails(false), [])
  const { stage, error, triedToLeave, submit } = usePlaceOrder()

  if (stage === 'paid') return <Navigate to="/success" replace />
  if (status !== 'ready')
    return (
      <div
        aria-busy
        className="mx-auto w-full max-w-page flex-1 space-y-6 bg-white px-4 pt-24 sm:px-8"
      >
        <div className="skeleton h-28 rounded-slip" />
        <div className="skeleton h-64 rounded-slip" />
      </div>
    )
  if (!items.length) return <Navigate to="/bag" replace />

  const { payable } = totals
  // Cash may have been their last choice but this order can be too big for it.
  const pay: PayForm = form.kind === 'cod' && !codAllowed(payable) ? { ...form, kind: 'upi' } : form
  const set = (p: Partial<PayForm>) => setForm({ ...pay, ...p })
  const issue = payIssue(pay, payable)

  const payButton = (className?: string) => (
    <Button
      type="submit"
      form="pay"
      disabled={!!issue || stage !== 'idle'}
      aria-describedby="pay-hint"
      className={className}
    >
      Pay {rupees(payable)}
      {pay.kind === 'cod' && ' on delivery'}
    </Button>
  )

  return (
    <div className="flex-1 bg-white">
      <title>Checkout, Khoya Paya</title>
      <div className="mx-auto w-full max-w-page px-4 pb-8 sm:px-8">
        <Route at="Checkout" />
        <h1 className="mt-6 mb-5 text-head font-bold">Checkout</h1>

        <div className="grid items-start gap-x-14 lg:grid-cols-[1fr_24rem]">
          <div>
            {error && <Failure message={error} />}
            <AddressSection address={address} />
            <form
              id="pay"
              noValidate
              onSubmit={(e) => {
                e.preventDefault()
                if (issue) return
                void submit({ items, totals, coupon: coupon?.code ?? null, address, slot, pay })
              }}
            >
              <SlotSection slot={slot} set={setSlot} />
              <PaymentSection pay={pay} set={set} payable={payable} />
            </form>
            <p id="pay-hint" className="flex min-h-6 items-center gap-2 text-soft">
              <Icon name={issue ? 'lock' : 'check'} className="size-4" />
              {issue ? `To pay: ${issue}` : `Ready. You'll pay ${rupees(payable)}.`}
            </p>
          </div>

          <aside
            aria-label="Order summary"
            className="sticky top-24 max-h-[calc(100dvh-var(--foot)-7rem)] overflow-y-auto rounded-slip bg-paper p-5 max-lg:hidden"
          >
            <h2 className="mb-3 text-title font-bold">Your order</h2>
            <Summary items={items} totals={totals} code={coupon?.code} />
            {payButton('mt-4 w-full')}
          </aside>
        </div>
      </div>

      <ActionBar
        payable={payable}
        note={
          <button
            onClick={() => setDetails(true)}
            aria-haspopup="dialog"
            className="min-h-11 text-note font-semibold text-coach underline underline-offset-4"
          >
            View order
          </button>
        }
      >
        {payButton()}
      </ActionBar>

      <Sheet open={details} close={close} title="Your order">
        <Summary items={items} totals={totals} code={coupon?.code} />
      </Sheet>

      {stage === 'paying' && <Processing pay={pay} payable={payable} triedToLeave={triedToLeave} />}
    </div>
  )
}

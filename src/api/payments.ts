import { digits } from '@/lib/card'
import type { PayForm } from '@/lib/payment'
import { wait } from '.'

/** The two things that always fail, so the retry path can be shown on demand. */
export const FAIL_UPI = 'fail@upi'
export const FAIL_CARD = '4000000000000002'

export class PaymentError extends Error {}

/**
 * A real app would swap card details for a gateway token in the browser. This does the same
 * shape of thing: the card never leaves this function, only "will it work" does.
 */
export function tokenise(p: PayForm) {
  const declined =
    (p.kind === 'upi' && p.upi === 'id' && p.upiId.trim().toLowerCase() === FAIL_UPI) ||
    (p.kind === 'card' && p.card === 'new' && digits(p.number) === FAIL_CARD)
  return { kind: p.kind, token: declined ? 'tok_declined' : 'tok_ok' }
}

export async function pay({ kind, token }: ReturnType<typeof tokenise>) {
  await wait(kind === 'cod' ? 900 : 2200)
  if (token === 'tok_declined')
    throw new PaymentError(
      kind === 'upi'
        ? `${FAIL_UPI} turned the payment down. No money has left your account.`
        : 'Your bank turned this card down. No money has left your account.',
    )
}

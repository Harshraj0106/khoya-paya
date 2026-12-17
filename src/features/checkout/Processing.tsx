import { motion } from 'framer-motion'
import { useRef } from 'react'
import { rupees } from '@/lib/money'
import { upiApps, type PayForm } from '@/lib/payment'
import { useFocusTrap } from '@/lib/useFocusTrap'

const waitingFor = (p: PayForm) =>
  p.kind === 'upi'
    ? p.upi === 'id'
      ? `We've sent a request to ${p.upiId.trim()}.`
      : `Waiting for ${upiApps[p.upi]}.`
    : p.kind === 'card'
      ? 'Checking with your bank.'
      : p.kind === 'netbanking'
        ? `Waiting for ${p.bank}.`
        : 'Writing up your order.'

interface Props {
  pay: PayForm
  payable: number
  /** They pressed Back while we were paying. */
  triedToLeave: boolean
}

export function Processing({ pay, payable, triedToLeave }: Props) {
  const box = useRef<HTMLDivElement>(null)
  useFocusTrap(box, () => {})

  return (
    <motion.div
      ref={box}
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="paying"
      aria-describedby="paying-note"
      tabIndex={-1}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-x-0 top-0 bottom-(--foot) z-40 grid place-content-center justify-items-center bg-white px-6 text-center outline-none focus-visible:shadow-none"
    >
      <svg viewBox="0 0 280 40" className="w-70" aria-hidden>
        <path d="M14 30h252" stroke="var(--color-line)" strokeWidth="5" strokeLinecap="round" />
        <circle cx="14" cy="30" r="7" fill="#fff" stroke="var(--color-ink)" strokeWidth="4" />
        <circle cx="266" cy="30" r="7" fill="#fff" stroke="var(--color-ink)" strokeWidth="4" />
        <motion.g
          initial={{ x: 20 }}
          animate={{ x: 206 }}
          transition={{ duration: 1.6, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
        >
          <rect y="6" width="52" height="20" rx="5" fill="var(--color-coach)" />
          <path d="M8 12h8v7H8zM22 12h8v7h-8zM36 12h8v7h-8z" fill="#fff" />
        </motion.g>
      </svg>
      <h2 id="paying" className="mt-6 text-head font-bold">
        {pay.kind === 'cod' ? 'Placing your order' : `Paying ${rupees(payable)}`}
      </h2>
      <p id="paying-note" className="mt-1 text-lead text-soft">
        {waitingFor(pay)}
      </p>
      <p role="status" className="mt-4 min-h-6 font-semibold">
        {triedToLeave && 'Hold on a moment. Leaving now could stop the payment halfway.'}
      </p>
    </motion.div>
  )
}

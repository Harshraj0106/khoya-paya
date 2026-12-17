import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'

// Where each paper dot lands: x, y, turn. Fixed, so the fall looks the same every time.
const dots = [
  [-46, 120, 'carry'],
  [-18, 150, 'wear'],
  [10, 134, 'machines'],
  [38, 158, 'pastimes'],
  [62, 118, 'wear'],
  [-70, 146, 'machines'],
  [84, 142, 'carry'],
  [-4, 112, 'pastimes'],
] as const

/** The collector's punch: bites down once, leaves a tick-marked hole, drops the dots. */
const Punch = () => {
  const still = useReducedMotion()
  return (
    <div aria-hidden className="relative mx-auto size-20">
      {!still &&
        dots.map(([x, y, colour], i) => (
          <motion.span
            key={i}
            className="absolute top-8 left-9 size-2.5 rounded-full"
            style={{ background: `var(--color-stock-${colour})` }}
            initial={{ x: 0, y: 0, opacity: 0 }}
            animate={{ x, y, opacity: [0, 1, 1, 0] }}
            transition={{
              delay: 0.62,
              duration: 0.9,
              ease: 'easeIn',
              x: { delay: 0.62, duration: 0.9, ease: 'easeOut' },
              opacity: { delay: 0.62, duration: 0.9, times: [0, 0.05, 0.75, 1] },
            }}
          />
        ))}
      <motion.svg
        viewBox="0 0 80 80"
        className="size-full"
        initial={still ? false : { scale: 0 }}
        animate={{ scale: [0, 1.12, 1] }}
        transition={{ delay: 0.5, duration: 0.35 }}
      >
        <circle cx="40" cy="40" r="38" fill="var(--color-paper)" />
        <motion.path
          d="M22 41l13 13 24-27"
          fill="none"
          stroke="var(--color-go)"
          strokeWidth="9"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={still ? false : { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ delay: 0.85, duration: 0.35 }}
        />
      </motion.svg>
    </div>
  )
}

export const PunchedTicket = ({ children }: { children: ReactNode }) => {
  const still = useReducedMotion()
  return (
    <motion.div
      initial={still ? false : { y: -50, rotate: -3, opacity: 0 }}
      animate={{ y: [-50, 0, 7, 0], rotate: 0, opacity: 1 }}
      transition={{
        duration: 0.45,
        ease: 'easeOut',
        // The small dip is the punch pressing down on the ticket.
        y: { duration: 0.75, times: [0, 0.6, 0.75, 1], ease: 'easeOut' },
      }}
      className="ticket-cut relative overflow-hidden rounded-slip bg-stock-machines px-6 pt-7 pb-8 text-center sm:px-10"
    >
      <Punch />
      {children}
    </motion.div>
  )
}

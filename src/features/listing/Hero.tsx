import { motion, useReducedMotion } from 'framer-motion'

let arrived = false

const Coach = ({ x }: { x: number }) => (
  <g transform={`translate(${x} 0)`}>
    <rect x="4" y="8" width="592" height="92" rx="10" fill="var(--color-coach)" />
    <path d="M4 34h592v34H4z" fill="var(--color-white)" opacity=".92" />
    {Array.from({ length: 9 }, (_, i) => (
      <g key={i} transform={`translate(${86 + i * 48} 38)`}>
        <rect width="34" height="26" rx="4" fill="var(--color-ink)" />
        <path d="M0 9h34M0 17h34" stroke="var(--color-sky)" strokeWidth="1.5" opacity=".55" />
      </g>
    ))}
    <path d="M26 24h40v76H26zM534 24h40v76h-40z" fill="var(--color-coach-deep)" />
    <path d="M34 32h24v24H34zM542 32h24v24h-24z" fill="var(--color-sky)" />
    <path d="M60 100h130v10H60zM410 100h130v10H410z" fill="var(--color-ink)" />
    {[88, 162, 438, 512].map((cx) => (
      <circle
        key={cx}
        cx={cx}
        cy="112"
        r="13"
        fill="var(--color-ink)"
        stroke="var(--color-edge)"
        strokeWidth="4"
      />
    ))}
    <path d="M594 90h14" stroke="var(--color-ink)" strokeWidth="7" />
  </g>
)

const Train = () => {
  const still = useReducedMotion() || arrived
  return (
    <motion.svg
      aria-hidden
      viewBox="0 0 2400 128"
      className="absolute bottom-1.5 left-0 h-20 w-auto max-w-none sm:h-28"
      initial={still ? false : { x: '45%' }}
      animate={{ x: 0 }}
      transition={{ duration: 2.4, ease: [0.16, 1, 0.3, 1] }}
      onAnimationComplete={() => void (arrived = true)}
    >
      {[0, 600, 1200, 1800].map((x) => (
        <Coach key={x} x={x} />
      ))}
    </motion.svg>
  )
}

export const Hero = () => (
  <section className="relative overflow-hidden border-b-[6px] border-ink bg-sky">
    <Train />
    <div className="relative mx-auto flex max-w-page flex-col gap-x-14 px-4 pt-6 sm:px-8 sm:pt-10 lg:flex-row-reverse lg:items-start lg:justify-between">
      <div className="max-w-md pb-5 lg:pt-3">
        <h1 className="text-balance font-sign text-head sm:text-plate">
          Left on a train, never collected, now yours
        </h1>
        <p className="mt-3 text-lead">
          Everything here waited 90 days in our cloakroom for its owner. Nobody came.
        </p>
      </div>
      <div aria-hidden className="w-full sm:w-fit">
        <div className="rounded-slip border-4 border-ink bg-board px-5 pt-5 pb-2 text-center font-sign sm:px-12">
          <p lang="hi" className="text-sign">
            खोया पाया
          </p>
          <p className="text-[clamp(2rem,4.4vw,4rem)] leading-none">Khoya Paya</p>
          <p className="narrow mt-2 border-t-[3px] border-ink pt-1.5 font-sans text-note font-semibold">
            Height above mean sea level 260 m, umbrellas stacked to 263 m
          </p>
        </div>
        <div className="mx-auto flex h-24 w-3/4 justify-between sm:h-28">
          <span className="w-4 bg-ink" />
          <span className="w-4 bg-ink" />
        </div>
      </div>
    </div>
  </section>
)

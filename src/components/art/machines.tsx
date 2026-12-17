import type { Drawing } from './types'

const row = (n: number, x: number, y: number, gap: number) =>
  Array.from({ length: n }, (_, i) => (
    <circle key={`${y}-${i}`} cx={x + i * gap} cy={y} r="5.5" fill="#fff" />
  ))

export const typewriter: Drawing = (c = '#2E6F73') => (
  <>
    <path d="M62 18h76v56H62z" fill="#fff" />
    <path d="M72 32h50M72 43h40M72 54h22" stroke="var(--ink)" strokeWidth="4" opacity=".65" />
    <path d="M26 64h148v18H26z" fill="var(--ink)" />
    <path d="M14 66h14v14H14zM172 66h14v14h-14z" fill="#C2373A" />
    <path d="M40 80h120l8 34H32z" fill={c} />
    <path d="M66 90h68v13H66z" fill="var(--ink)" />
    <path d="M30 112h140l16 48q2 12-10 12H24q-12 0-10-12z" fill={c} />
    <path d="M34 118h132l13 40H21z" fill="var(--ink)" />
    {row(9, 48, 127, 13)}
    {row(9, 44, 140, 14)}
    <path d="M62 152h76" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
  </>
)

export const turntable: Drawing = (c = '#3F73B5') => (
  <>
    <path d="M24 26h152v66H24z" fill={c} />
    <path d="M32 34h136v50H32z" fill="#fff" opacity=".25" />
    <path d="M18 92h164v68q0 10-10 10H28q-10 0-10-10z" fill={c} />
    <path d="M18 92h164v8H18z" fill="var(--ink)" />
    <ellipse cx="86" cy="128" rx="58" ry="26" fill="var(--ink)" />
    <ellipse
      cx="86"
      cy="128"
      rx="42"
      ry="18"
      fill="none"
      stroke="#fff"
      strokeWidth="1.5"
      opacity=".45"
    />
    <ellipse cx="86" cy="128" rx="19" ry="8.5" fill="#E9B949" />
    <circle cx="86" cy="128" r="2.5" fill="var(--ink)" />
    <circle cx="162" cy="112" r="8" fill="#fff" />
    <path
      d="M162 112l-6 26-26 4"
      fill="none"
      stroke="#fff"
      strokeWidth="5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="164" cy="154" r="6" fill="#fff" />
    <path d="M82 26q0-12 18-12t18 12" fill="none" stroke="var(--ink)" strokeWidth="7" />
    <path d="M30 170h18v8H30zM152 170h18v8h-18z" fill="var(--ink)" />
  </>
)

export const radio: Drawing = (c = '#F2B705') => (
  <>
    <path d="M150 60l28-44" stroke="var(--ink)" strokeWidth="5" strokeLinecap="round" />
    <circle cx="178" cy="16" r="5" fill="var(--ink)" />
    <path d="M50 62V50q0-8 8-8h60q8 0 8 8v12" fill="none" stroke="var(--ink)" strokeWidth="8" />
    <rect x="18" y="58" width="164" height="110" rx="14" fill={c} />
    <circle cx="66" cy="113" r="36" fill="var(--ink)" />
    <circle cx="66" cy="113" r="25" fill="none" stroke={c} strokeWidth="4" strokeDasharray="3 6" />
    <circle cx="66" cy="113" r="13" fill="none" stroke={c} strokeWidth="4" strokeDasharray="3 5" />
    <rect x="112" y="76" width="56" height="30" rx="4" fill="#fff" />
    <path
      d="M120 98v-8M130 98V86M140 98v-8M150 98V86M160 98v-8"
      stroke="var(--ink)"
      strokeWidth="3"
    />
    <path d="M136 78v26" stroke="#C2373A" strokeWidth="4" />
    <circle cx="126" cy="134" r="13" fill="var(--ink)" />
    <circle cx="156" cy="134" r="13" fill="var(--ink)" />
    <path d="M126 134l6-7M156 134l-3-9" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
    <path d="M30 168h20v8H30zM150 168h20v8h-20z" fill="var(--ink)" />
  </>
)

export const clock: Drawing = (c = '#C2373A') => (
  <>
    <path
      d="M58 158l-16 22M142 158l16 22"
      stroke="var(--ink)"
      strokeWidth="10"
      strokeLinecap="round"
    />
    <path d="M100 40V22M88 22h24" stroke="var(--ink)" strokeWidth="7" strokeLinecap="round" />
    <path d="M30 66q-6-30 20-38 20-4 32 14zM170 66q6-30-20-38-20-4-32 14z" fill={c} />
    <circle cx="100" cy="108" r="64" fill={c} />
    <circle cx="100" cy="108" r="50" fill="#fff" />
    <path
      d="M100 64v9M100 143v9M56 108h9M135 108h9"
      stroke="var(--ink)"
      strokeWidth="6"
      strokeLinecap="round"
    />
    <path d="M100 108V80M100 108l20 14" stroke="var(--ink)" strokeWidth="7" strokeLinecap="round" />
    <path d="M100 108l-18-12" stroke="#1B4F91" strokeWidth="4" strokeLinecap="round" />
    <circle cx="100" cy="108" r="6" fill="var(--ink)" />
    <path
      d="M14 84l-8-6M12 102H2M186 84l8-6M188 102h10"
      stroke="var(--ink)"
      strokeWidth="5"
      strokeLinecap="round"
    />
  </>
)

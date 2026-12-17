import type { Drawing } from './types'

export const camera: Drawing = (c = '#B9C6D0') => (
  <>
    <path d="M22 74Q4 120 22 176M178 74q18 46 0 102" fill="none" stroke="#8A5A33" strokeWidth="7" />
    <path d="M70 50h60l8 18H62z" fill={c} />
    <path d="M34 54h24v14H34zM144 56h20v12h-20z" fill="var(--ink)" />
    <rect x="18" y="64" width="164" height="96" rx="10" fill="var(--ink)" />
    <path
      d="M18 74q0-10 10-10h144q10 0 10 10v10H18zM18 144h164v6q0 10-10 10H28q-10 0-10-10z"
      fill={c}
    />
    <circle cx="100" cy="112" r="42" fill={c} />
    <circle cx="100" cy="112" r="34" fill="var(--ink)" />
    <circle cx="100" cy="112" r="22" fill="#1B4F91" />
    <circle cx="100" cy="112" r="10" fill="var(--ink)" />
    <path d="M84 100q6-8 14-9" stroke="#fff" strokeWidth="5" strokeLinecap="round" fill="none" />
    <path d="M88 54h24v12H88z" fill="var(--ink)" />
    <rect x="150" y="92" width="20" height="12" rx="2" fill="#C2373A" />
  </>
)

export const ukulele: Drawing = (c = '#A8602F') => (
  <g transform="translate(10 18) scale(.88) rotate(38 100 100)">
    <path d="M91 -2h18v84H91z" fill="var(--ink)" />
    <path d="M86-22h28l-4 24H90z" fill={c} />
    <path
      d="M80-16h8M80-6h8M112-16h8M112-6h8"
      stroke="var(--ink)"
      strokeWidth="6"
      strokeLinecap="round"
    />
    <path
      d="M100 74c32 0 38 22 28 40-4 8 22 16 22 46 0 32-24 44-50 44s-50-12-50-44c0-30 26-38 22-46-10-18-4-40 28-40"
      fill={c}
    />
    <circle cx="100" cy="124" r="17" fill="var(--ink)" />
    <circle
      cx="100"
      cy="124"
      r="22"
      fill="none"
      stroke="#fff"
      strokeWidth="3"
      strokeDasharray="4 4"
    />
    <path d="M80 170h40v9H80z" fill="var(--ink)" />
    <path d="M95 0v172M100 0v172M105 0v172" stroke="#fff" strokeWidth="1.6" opacity=".85" />
    <path d="M91 18h18M91 34h18M91 50h18" stroke="#fff" strokeWidth="2" opacity=".6" />
  </g>
)

export const chess: Drawing = (c = '#C98A4B') => (
  <>
    <path d="M10 168l28-54h124l28 54z" fill="#fff" />
    {[0, 1, 2].map((r) =>
      [0, 1, 2, 3, 4, 5].map((i) => {
        if ((i + r) % 2) return null
        const y = 114 + r * 18
        const half = (k: number) => 62 + k * 9.33
        const x = (k: number, row: number) => 100 - half(row) + (k * 2 * half(row)) / 6
        return (
          <path
            key={`${r}${i}`}
            d={`M${x(i, r)} ${y}L${x(i + 1, r)} ${y}L${x(i + 1, r + 1)} ${y + 18}L${x(i, r + 1)} ${y + 18}z`}
            fill="var(--ink)"
          />
        )
      }),
    )}
    <path d="M10 168h180v12H10z" fill={c} />
    <path
      d="M52 140h44l-4-12q-6-18 4-36 8-18-4-36-10-14-28-12l-4-10-8 14q-16 12-22 32l8 10 20-8q-2 14-8 28-2 10 2 18z"
      fill="var(--ink)"
    />
    <circle cx="62" cy="58" r="3.5" fill="#fff" />
    <path
      d="M124 150h36l-4-12q-6-14-4-34h-20q2 20-4 34z"
      fill="#fff"
      stroke="var(--ink)"
      strokeWidth="4"
    />
    <path
      d="M126 104h32V82h-8v8h-4v-8h-8v8h-4v-8h-8z"
      fill="#fff"
      stroke="var(--ink)"
      strokeWidth="4"
    />
  </>
)

export const binoculars: Drawing = (c = '#7A4B2A') => (
  <>
    <path d="M50 46Q100-6 150 46" fill="none" stroke="var(--ink)" strokeWidth="5" />
    <path d="M50 44h34v18H50zM116 44h34v18h-34z" fill="var(--ink)" />
    <path d="M84 72h32v40H84z" fill="var(--ink)" />
    <path d="M93 64h14v16H93z" fill="#E9B949" />
    <path
      d="M52 62h30q8 0 8 10v60H24q2-34 14-60 4-10 14-10M148 62h-30q-8 0-8 10v60h66q-2-34-14-60-4-10-14-10"
      fill={c}
    />
    <path
      d="M18 128h76v40q0 8-8 8H26q-8 0-8-8zM106 128h76v40q0 8-8 8h-60q-8 0-8-8z"
      fill="var(--ink)"
    />
    <ellipse cx="56" cy="154" rx="27" ry="15" fill="#8FC1DE" />
    <ellipse cx="144" cy="154" rx="27" ry="15" fill="#8FC1DE" />
    <path
      d="M40 152q4-7 14-8M128 152q4-7 14-8"
      stroke="#fff"
      strokeWidth="5"
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M44 84q4-10 12-12M156 84q-4-10-12-12"
      stroke="#fff"
      strokeWidth="5"
      strokeLinecap="round"
      fill="none"
      opacity=".45"
    />
  </>
)

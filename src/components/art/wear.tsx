import type { Drawing } from './types'

export const sunglasses: Drawing = (c = '#3A3F4A') => (
  <>
    <path
      d="M22 82L40 48q4-8 14-6M178 82l-18-34q-4-8-14-6"
      fill="none"
      stroke="var(--ink)"
      strokeWidth="9"
      strokeLinecap="round"
    />
    <path
      d="M14 76h72l6 8h16l6-8h72v14h-6q-2 44-38 44-32 0-36-36h-12q-4 36-36 36-36 0-38-44h-6z"
      fill="var(--ink)"
    />
    <path d="M30 88h50q0 36-24 36T30 88M120 88h50q0 36-26 36t-24-36" fill={c} />
    <path d="M38 94h18l-12 18q-6-6-6-18M128 94h18l-12 18q-6-6-6-18" fill="#fff" opacity=".5" />
    <path d="M40 152h120" stroke="var(--ink)" strokeWidth="5" strokeLinecap="round" opacity=".25" />
  </>
)

export const watch: Drawing = (c = '#C99A3B') => (
  <>
    <path
      d="M112 34q30-26 52-6t2 46"
      fill="none"
      stroke={c}
      strokeWidth="8"
      strokeDasharray="10 5"
    />
    <circle cx="100" cy="36" r="13" fill="none" stroke="var(--ink)" strokeWidth="7" />
    <path d="M91 46h18v14H91z" fill="var(--ink)" />
    <circle cx="100" cy="116" r="62" fill={c} />
    <circle cx="100" cy="116" r="49" fill="#fff" />
    <path
      d="M100 73v10M100 149v10M57 116h10M133 116h10M70 86l6 6M130 86l-6 6M70 146l6-6M130 146l-6-6"
      stroke="var(--ink)"
      strokeWidth="5"
      strokeLinecap="round"
    />
    <path
      d="M100 116l26-15M100 116l-16-30"
      stroke="var(--ink)"
      strokeWidth="7"
      strokeLinecap="round"
    />
    <circle cx="100" cy="116" r="7" fill="#C2373A" />
  </>
)

export const hat: Drawing = (c = '#8A5A3A') => (
  <>
    <path d="M10 130q10-14 40-14h100q30 0 40 14-24 32-90 32t-90-32" fill={c} />
    <path d="M10 130q10-14 40-14h100q30 0 40 14-30 16-90 16t-90-16" fill="#fff" opacity=".2" />
    <path d="M46 130q2-66 22-82 14-10 32 2 18-12 32-2 20 16 22 82-54 16-108 0" fill={c} />
    <path d="M100 50q-6 20 0 38 6-18 0-38" fill="var(--ink)" opacity=".45" />
    <path d="M48 104q52 14 104 0l2 26q-54 16-108 0z" fill="var(--ink)" />
    <path d="M140 108l14-40q8 14 2 38z" fill="#C2373A" />
  </>
)

export const shoe: Drawing = (c = '#7D6A58') => (
  <>
    <path d="M30 62q20 12 46 0l12 10q18 34 60 40 32 6 32 34H26q-6-44 4-84" fill={c} />
    <path d="M148 112q32 6 32 34h-46q-4-24 14-34" fill="#fff" opacity=".4" />
    <path d="M22 144h160v10q0 12-12 12H34q-12 0-12-12z" fill="#fff" />
    <path d="M22 152h160" stroke="var(--ink)" strokeWidth="5" />
    <path d="M30 62q20 12 46 0l4 18q-26 10-52 2z" fill="var(--ink)" />
    <path
      d="M82 98l20-13M96 110l19-14M112 119l17-13"
      stroke="#fff"
      strokeWidth="7"
      strokeLinecap="round"
    />
    <path
      d="M36 104q14 4 22 38"
      fill="none"
      stroke="var(--ink)"
      strokeWidth="4"
      strokeDasharray="6 5"
    />
    <g transform="rotate(12 154 58)">
      <rect x="130" y="40" width="50" height="28" rx="4" fill="#fff" />
      <circle cx="138" cy="54" r="3.5" fill="var(--ink)" />
      <path d="M170 54h-20m7-7l-7 7 7 7" fill="none" stroke="#C2373A" strokeWidth="4" />
    </g>
  </>
)

import type { Drawing } from './types'

export const suitcase: Drawing = (c = '#9A6236') => (
  <>
    <path d="M76 62V46q0-8 8-8h32q8 0 8 8v16" fill="none" stroke="var(--ink)" strokeWidth="9" />
    <rect x="24" y="58" width="152" height="104" rx="10" fill={c} />
    <path d="M24 100h152v8H24z" fill="var(--ink)" opacity=".25" />
    <path d="M52 58h14v104H52zM134 58h14v104h-14z" fill="var(--ink)" />
    <path d="M49 92h20v22H49zM131 92h20v22h-20z" fill="#E9B949" />
    <path d="M55 98h8v10h-8zM137 98h8v10h-8z" fill="var(--ink)" />
    <path
      d="M24 78V68q0-10 10-10h10zM176 78V68q0-10-10-10h-10zM24 142v10q0 10 10 10h10zM176 142v10q0 10-10 10h-10z"
      fill="var(--ink)"
    />
    <g transform="rotate(-9 100 132)">
      <rect x="80" y="116" width="40" height="28" rx="3" fill="#fff" />
      <path d="M86 124h28M86 131h18" stroke="#C2373A" strokeWidth="4" />
    </g>
    <path d="M36 162h16v7H36zM148 162h16v7h-16z" fill="var(--ink)" />
  </>
)

export const backpack: Drawing = (c = '#5B7A4B') => (
  <>
    <path d="M82 42q0-20 18-20t18 20" fill="none" stroke="var(--ink)" strokeWidth="8" />
    <path d="M44 96q-16 6-16 34v26h22zM156 96q16 6 16 34v26h-22z" fill="var(--ink)" />
    <path d="M44 84q0-48 56-48t56 48v78q0 12-12 12H56q-12 0-12-12z" fill={c} />
    <path d="M44 84q0-48 56-48t56 48v14q-56 22-112 0z" fill="var(--ink)" opacity=".28" />
    <rect x="62" y="118" width="76" height="44" rx="7" fill="#fff" opacity=".22" />
    <path d="M62 130h76" stroke="var(--ink)" strokeWidth="5" />
    <path d="M70 90h11v46H70zM119 90h11v46h-11z" fill="#E7C99A" />
    <path d="M67 106h17v13H67zM116 106h17v13h-17z" fill="var(--ink)" />
    <rect x="90" y="140" width="20" height="13" rx="2" fill="#fff" />
  </>
)

export const umbrella: Drawing = (c = '#E0678C') => (
  <>
    <path d="M100 26v-10" stroke="var(--ink)" strokeWidth="7" strokeLinecap="round" />
    <path
      d="M100 90v68q0 18 17 18t17-16"
      fill="none"
      stroke="var(--ink)"
      strokeWidth="8"
      strokeLinecap="round"
    />
    <path
      d="M16 104q4-78 84-80 80 2 84 80-14-14-28 0-14-14-28 0-14-14-28 0-14-14-28 0-14-14-28 0-14-14-28 0"
      fill={c}
    />
    <path d="M72 104Q70 52 100 24q30 28 28 80-14-14-28 0-14-14-28 0" fill="#fff" opacity=".34" />
    <path
      d="M44 104Q50 50 100 24M156 104Q150 50 100 24"
      fill="none"
      stroke="var(--ink)"
      strokeWidth="3"
      opacity=".55"
    />
    <path
      d="M36 132l-6 14M60 142l-6 14M162 128l-6 14M150 152l-6 14"
      stroke="var(--ink)"
      strokeWidth="5"
      strokeLinecap="round"
    />
  </>
)

export const flask: Drawing = (c = '#B9C6D0') => (
  <>
    <path
      d="M132 84h18q10 0 10 10v44q0 10-10 10h-18"
      fill="none"
      stroke="var(--ink)"
      strokeWidth="9"
    />
    <path d="M70 70q0-12 10-16h40q10 4 10 16v96q0 12-12 12H82q-12 0-12-12z" fill={c} />
    <path d="M80 66h12v100H80z" fill="#fff" opacity=".6" />
    <path d="M70 92h60v10H70zM70 148h60v10H70z" fill="#1B4F91" />
    <path d="M78 54V34q0-8 8-8h28q8 0 8 8v20z" fill="var(--ink)" />
    <path d="M78 42h44" stroke="#fff" strokeWidth="3" opacity=".5" />
    <path
      d="M40 60q-9-9 0-18t0-18M22 70q-9-9 0-18t0-18"
      fill="none"
      stroke="var(--ink)"
      strokeWidth="5"
      strokeLinecap="round"
      opacity=".7"
    />
  </>
)

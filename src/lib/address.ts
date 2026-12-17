import type { Address } from '@/types'

export type Draft = Omit<Address, 'id'>
type Rule = (s: string) => string | null

/** Accepts +91, a leading 0 and spaces, because people paste all three. */
export const cleanPhone = (s: string) => s.replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, '')

const rules: Record<keyof Draft, Rule> = {
  label: () => null,
  name: (s) => (s.trim().length > 1 ? null : 'Who should the courier ask for?'),
  phone: (s) => {
    const n = cleanPhone(s)
    if (!n) return 'Enter a mobile number for the courier to call.'
    if (n.length !== 10) return `That's ${n.length} digits. Indian mobile numbers have 10.`
    return /^[6-9]/.test(n) ? null : 'Indian mobile numbers start with 6, 7, 8 or 9.'
  },
  pincode: (s) => {
    if (!s) return 'Enter the 6-digit pincode.'
    if (!/^\d{6}$/.test(s)) return `That's ${s.length} digits. Pincodes have 6.`
    return s[0] === '0' ? 'Pincodes never start with 0.' : null
  },
  street: (s) => (s.trim().length > 4 ? null : 'Add the flat or house number and the street.'),
  city: (s) => (s.trim().length > 1 ? null : 'Which city or town?'),
  state: (s) => (s ? null : 'Pick a state.'),
}

export const fieldError = (key: keyof Draft, value: string) => rules[key](value)

export function addressErrors(d: Draft) {
  const bad = (Object.keys(rules) as (keyof Draft)[])
    .map((k) => [k, rules[k](d[k])] as const)
    .filter(([, e]) => e)
  return Object.fromEntries(bad) as Partial<Record<keyof Draft, string>>
}

export const spokenPhone = (p: string) => `${p.slice(0, 5)} ${p.slice(5)}`

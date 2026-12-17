export type Brand = 'Visa' | 'Mastercard' | 'RuPay'

export const digits = (s: string) => s.replace(/\D/g, '')

/** Works on a half-typed number so the badge appears as soon as it can. */
export function cardBrand(num: string): Brand | null {
  const n = digits(num)
  if (n.startsWith('4')) return 'Visa'
  if (/^(60|65|81|82|508|353|356)/.test(n)) return 'RuPay'
  if (/^5[1-5]/.test(n)) return 'Mastercard'
  // The newer Mastercard range, 2221 to 2720.
  if (n.length >= 4 && +n.slice(0, 4) >= 2221 && +n.slice(0, 4) <= 2720) return 'Mastercard'
  return null
}

export function luhn(num: string) {
  const sum = [...digits(num)].reverse().reduce((s, ch, i) => {
    const d = +ch * (i % 2 ? 2 : 1)
    return s + (d > 9 ? d - 9 : d)
  }, 0)
  return sum > 0 && sum % 10 === 0
}

export const groupCard = (s: string) =>
  digits(s)
    .slice(0, 16)
    .replace(/(\d{4})(?=\d)/g, '$1 ')

export function formatExpiry(s: string) {
  // Autofill sometimes hands over MM/YYYY.
  const long = s.match(/^\s*(\d{1,2})\s*\/\s*20(\d\d)\s*$/)
  if (long) return `${long[1]!.padStart(2, '0')}/${long[2]}`
  // "5" can only mean May, and "1/" can only mean January.
  if (/^[2-9]$/.test(s) || /^[1-9]\/$/.test(s)) return `0${s[0]}`
  const d = digits(s).slice(0, 4)
  return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d
}

export function cardNumberError(s: string) {
  const n = digits(s)
  if (!n) return 'Enter the long number on the front of the card.'
  if (n.length >= 4 && !cardBrand(n)) return 'We take Visa, Mastercard and RuPay cards.'
  if (n.length < 16) return `That's ${n.length} digits. Card numbers have 16.`
  if (!luhn(n)) return "That number doesn't add up. Check for a swapped or missing digit."
  return null
}

export function expiryError(s: string, now = new Date()) {
  const d = digits(s)
  if (d.length < 4) return 'Enter the expiry as MM/YY.'
  const month = +d.slice(0, 2)
  const year = 2000 + +d.slice(2)
  if (month < 1 || month > 12) return `There's no month ${d.slice(0, 2)}. Use 01 to 12.`
  // Cards work until the end of the printed month.
  if (new Date(year, month, 1) <= now) return 'This card has expired. Try another one.'
  if (year > now.getFullYear() + 20) return 'That expiry is very far away. Check the year.'
  return null
}

export const cvvError = (s: string) =>
  /^\d{3}$/.test(s) ? null : 'Enter the 3 digits on the back of the card.'

export const cardNameError = (s: string) =>
  /^[\p{L}\p{M} .'-]{2,}$/u.test(s.trim()) ? null : 'Enter the name as printed on the card.'

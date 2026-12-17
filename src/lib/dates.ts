const fmt = (opts: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('en-IN', opts)

const dayMonth = fmt({ day: 'numeric', month: 'short' })
const weekday = fmt({ weekday: 'short', day: 'numeric', month: 'short' })
const full = fmt({ weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
const stamp = fmt({
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
  hour12: true,
})

type When = Date | string
export const shortDate = (d: When) => dayMonth.format(new Date(d))
export const dayLabel = (d: When) => weekday.format(new Date(d))
export const longDate = (d: When) => full.format(new Date(d))
export const dateTime = (d: When) => stamp.format(new Date(d))

export function addDays(from: Date, days: number) {
  const d = new Date(from)
  d.setDate(d.getDate() + days)
  return d
}

export function endOfDay(from: Date) {
  const d = new Date(from)
  d.setHours(23, 59, 59, 999)
  return d
}

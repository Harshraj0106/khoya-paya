import type { ReactNode } from 'react'
import { cx } from '@/lib/cx'
import { rupees } from '@/lib/money'
import type { Totals } from '@/lib/pricing'

const Row = ({
  name,
  children,
  good,
}: {
  name: ReactNode
  children: ReactNode
  good?: boolean
}) => (
  <div className="flex items-baseline justify-between gap-4 py-1">
    <dt>{name}</dt>
    <dd className={cx('money font-semibold', good && 'text-go')}>{children}</dd>
  </div>
)

const minus = (n: number) => (n ? `−${rupees(n)}` : rupees(0))

interface Props {
  totals: Totals
  code?: string | null
  /** "Amount payable" before paying, "Amount paid" after. */
  totalLabel?: string
  className?: string
}

/** The same five rows on every screen, straight from getTotals. */
export const PriceRows = ({ totals: t, code, totalLabel = 'Amount payable', className }: Props) => (
  <dl className={className}>
    <Row name={`Total MRP (${t.count} ${t.count === 1 ? 'item' : 'items'})`}>{rupees(t.mrp)}</Row>
    <Row name="Discount on MRP" good>
      {minus(t.discount)}
    </Row>
    <Row name={code ? `Coupon ${code}` : 'Coupon discount'} good={t.couponOff > 0}>
      {minus(t.couponOff)}
    </Row>
    <Row name="Delivery fee" good={!t.delivery}>
      {t.delivery ? rupees(t.delivery) : 'Free'}
    </Row>
    <div className="mt-2 flex items-baseline justify-between gap-4 border-t-2 border-dashed border-edge pt-3">
      <dt className="font-bold">{totalLabel}</dt>
      <dd className="money text-head font-bold">{rupees(t.payable)}</dd>
    </div>
  </dl>
)

export const Savings = ({ amount }: { amount: number }) =>
  amount > 0 && (
    <p className="mt-3 rounded-tag bg-go-wash px-3 pt-2.5 pb-2 font-semibold text-go">
      You're saving <span className="money">{rupees(amount)}</span> on this order
    </p>
  )

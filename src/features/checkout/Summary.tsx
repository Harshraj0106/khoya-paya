import { Link } from 'react-router-dom'
import { ProductPhoto } from '@/components/ProductPhoto'
import { PriceRows, Savings } from '@/components/PriceSlip'
import { stock } from '@/components/stock'
import { rupees } from '@/lib/money'
import type { Totals } from '@/lib/pricing'
import type { BagItem } from '@/store/useBag'

interface Props {
  items: BagItem[]
  totals: Totals
  code?: string
}

export const Summary = ({ items, totals, code }: Props) => (
  <>
    <ul className="mb-3 space-y-3 border-b-2 border-dashed border-line pb-4">
      {items.map((i) => (
        <li key={i.id} className="flex items-center gap-3">
          <div
            className={`size-12 shrink-0 overflow-hidden rounded-tag ${stock[i.product.category]}`}
          >
            <ProductPhoto product={i.product} variant={i.variant} sizes="3rem" />
          </div>
          <p className="min-w-0 flex-1 leading-tight">
            {i.product.name}
            <span className="block text-note text-soft">
              {i.variant.name}, {i.qty} {i.qty === 1 ? 'piece' : 'pieces'}
            </span>
          </p>
          <span className="money font-semibold">{rupees(i.price * i.qty)}</span>
        </li>
      ))}
    </ul>
    <Link
      to="/bag"
      className="-mt-3 mb-1 inline-flex min-h-11 items-center text-note font-semibold text-coach underline decoration-2 underline-offset-4"
    >
      Edit bag
    </Link>
    <PriceRows totals={totals} code={code} />
    <Savings amount={totals.savings} />
  </>
)

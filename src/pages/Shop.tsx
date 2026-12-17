import { Button } from '@/components/Button'
import { EmptyState } from '@/components/EmptyState'
import { CardSkeleton } from '@/features/listing/CardSkeleton'
import { Filters } from '@/features/listing/Filters'
import { Hero } from '@/features/listing/Hero'
import { ProductCard } from '@/features/listing/ProductCard'
import { useView } from '@/features/listing/useView'
import { browse } from '@/lib/browse'
import { useCatalog } from '@/store/catalog'
import { useShop } from '@/store/shop'

const grid = 'grid grid-cols-2 gap-x-3 gap-y-5 sm:gap-x-5 sm:gap-y-7 md:grid-cols-3 xl:grid-cols-4'

export function Shop() {
  const { status, products } = useCatalog()
  const wished = useShop((s) => s.wished)
  const { view, set, clear } = useView()
  const found = browse(products, view, wished)
  const loading = status !== 'ready'
  const nothingSaved = view.saved && wished.length === 0

  return (
    <>
      <title>Khoya Paya, the lost property shop</title>
      <Hero />
      <section aria-labelledby="shelf" className="mx-auto w-full max-w-page px-4 py-6 sm:px-8">
        <Filters view={view} set={set} />

        <div className="mt-5 mb-4 flex min-h-11 items-center justify-between gap-4">
          <h2 id="shelf" className="font-sign text-title">
            <span role="status">
              {loading
                ? 'Opening the cloakroom'
                : `${found.length} ${view.saved ? 'saved' : 'unclaimed'} ${found.length === 1 ? 'thing' : 'things'}`}
            </span>
          </h2>
          {(view.cat || view.price || view.q || view.saved) && found.length > 0 && (
            <Button look="quiet" onClick={clear}>
              Show everything
            </Button>
          )}
        </div>

        {loading && (
          <ul className={grid} aria-hidden>
            {Array.from({ length: 8 }, (_, i) => (
              <CardSkeleton key={i} />
            ))}
          </ul>
        )}

        {!loading && found.length > 0 && (
          <ul className={grid}>
            {found.map((p, i) => (
              <ProductCard key={p.id} product={p} eager={i < 4} />
            ))}
          </ul>
        )}

        {!loading && !found.length && (
          <EmptyState
            title={nothingSaved ? 'Nothing put aside yet' : 'Nobody has lost one of those'}
            action={<Button onClick={clear}>Show everything</Button>}
          >
            {nothingSaved
              ? 'Tap the heart on anything you like and it will wait for you here.'
              : 'Give it a week, people lose everything eventually. Or loosen the filters.'}
          </EmptyState>
        )}
      </section>
    </>
  )
}

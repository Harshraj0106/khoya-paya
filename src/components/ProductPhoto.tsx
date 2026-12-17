import { useState } from 'react'
import { cx } from '@/lib/cx'
import type { Product, Variant } from '@/types'
import { ProductArt } from './art'

const src = (photo: string, w: number) => `${photo}?auto=format&fit=crop&w=${w}&h=${w}&q=70`

interface Props {
  product: Product
  variant?: Variant
  /** Zoomed in and in full colour, instead of printed in one ink on the ticket. */
  closeUp?: boolean
  sizes?: string
  eager?: boolean
}

export function ProductPhoto({ product, variant, closeUp, sizes = '96px', eager }: Props) {
  const [failed, setFailed] = useState(false)
  const zoom = closeUp && 'scale-[1.7]'

  if (failed)
    return (
      <div className={cx('size-full', zoom)}>
        <ProductArt
          id={product.id}
          colour={(variant ?? product.variants[0])?.hex}
          label={closeUp ? undefined : product.alt}
        />
      </div>
    )

  return (
    <img
      src={src(product.photo, 400)}
      srcSet={[200, 400, 800].map((w) => `${src(product.photo, w)} ${w}w`).join(', ')}
      sizes={sizes}
      alt={closeUp ? '' : product.alt}
      width={400}
      height={400}
      loading={eager ? 'eager' : 'lazy'}
      onError={() => setFailed(true)}
      className={cx('size-full object-cover', zoom || 'mix-blend-multiply contrast-110 grayscale')}
    />
  )
}

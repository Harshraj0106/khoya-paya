import { motion } from 'framer-motion'
import { useCallback, useState } from 'react'
import { Icon } from '@/components/icons'
import { ProductPhoto } from '@/components/ProductPhoto'
import { Stepper } from '@/components/Stepper'
import { stock } from '@/components/stock'
import { VariantPicker } from '@/components/VariantPicker'
import { rupees } from '@/lib/money'
import { MAX_QTY, useShop } from '@/store/shop'
import { toast } from '@/store/toasts'
import type { BagItem } from '@/store/useBag'

const quiet =
  'min-h-11 text-note font-semibold text-coach underline decoration-2 underline-offset-4 hover:text-coach-deep'

export function BagLine({ item }: { item: BagItem }) {
  const { id, product, variant, qty, price, mrp } = item
  const [open, setOpen] = useState(false)
  const close = useCallback(() => setOpen(false), [])
  const { setQty, changeVariant, remove, restore, wish, toggleWish } = useShop.getState()

  const takeOut = (toWishlist: boolean) => {
    const wasSaved = useShop.getState().wished.includes(product.id)
    const gone = remove(id)
    if (!gone) return
    if (toWishlist) wish(product.id)
    // The button they pressed is leaving with the row, so park focus somewhere sensible.
    document.getElementById('main')?.focus({ preventScroll: true })
    toast(
      toWishlist ? `${product.name} is saved for later.` : `${product.name} is out of your bag.`,
      {
        label: 'Undo',
        run: () => {
          restore(gone)
          if (toWishlist && !wasSaved) toggleWish(product.id)
        },
      },
    )
  }

  const switchTo = (to: string) => {
    const twin = useShop
      .getState()
      .lines.find((l) => l.productId === product.id && l.variantId === to)
    const name = product.variants.find((v) => v.id === to)!.name
    changeVariant(id, to)
    if (twin && twin.id !== id)
      toast(
        twin.qty + qty > MAX_QTY
          ? `Joined with the ${name} you already had. We capped it at ${MAX_QTY}.`
          : `Joined with the ${name} you already had.`,
      )
    close()
  }

  return (
    <motion.li
      layout="position"
      exit={{ opacity: 0, x: -60 }}
      transition={{ duration: 0.25 }}
      className="relative flex gap-4 border-b-2 border-dashed border-line py-5 last:border-0 sm:gap-6"
    >
      <div
        className={`ticket-cut size-24 shrink-0 overflow-hidden rounded-slip [--r:6px] sm:size-32 ${stock[product.category]}`}
      >
        <ProductPhoto product={product} variant={variant} sizes="8rem" eager />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-note text-soft">{product.brand}</p>
            <h2 className="font-sign text-lead leading-tight sm:text-title">{product.name}</h2>
          </div>
          <button
            onClick={() => takeOut(false)}
            aria-label={`Remove ${product.name}, ${variant.name}`}
            className="-mt-1 -mr-2 grid size-11 shrink-0 place-items-center rounded-tag hover:bg-sky"
          >
            <Icon name="bin" />
          </button>
        </div>

        <button
          className={quiet}
          onClick={() => setOpen(true)}
          aria-haspopup="dialog"
          aria-expanded={open}
        >
          {product.variantLabel}: {variant.name}
          <span className="sr-only">, change</span>
          <Icon name="down" className="ml-1 inline size-3.5" />
        </button>

        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <Stepper
            qty={qty}
            max={MAX_QTY}
            of={`${product.name}, ${variant.name}`}
            set={(n) => setQty(id, n)}
          />
          <p className="money text-right">
            <span className="text-title font-bold">{rupees(price * qty)}</span>{' '}
            <s className="text-note text-soft">
              <span className="sr-only">MRP </span>
              {rupees(mrp * qty)}
            </s>
            {qty > 1 && <span className="block text-note text-soft">{rupees(price)} each</span>}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-4">
          <button className={quiet} onClick={() => takeOut(true)}>
            Move to wishlist
            <span className="sr-only">: {product.name}</span>
          </button>
          {qty === MAX_QTY && (
            <p className="text-note text-soft">{MAX_QTY} is the limit per item</p>
          )}
        </div>
      </div>

      <VariantPicker
        product={product}
        now={variant.id}
        open={open}
        close={close}
        pick={switchTo}
        cta="Use this one"
        popoverClass="top-24 left-36 w-80"
      />
    </motion.li>
  )
}

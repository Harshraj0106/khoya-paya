import { motion } from 'framer-motion'
import { useCallback, useRef, useState } from 'react'
import { Button } from '@/components/Button'
import { flyToBag } from '@/components/FlyingTicket'
import { Icon } from '@/components/icons'
import { ProductPhoto } from '@/components/ProductPhoto'
import { stock } from '@/components/stock'
import { VariantPicker } from '@/components/VariantPicker'
import { percentOff, rupees } from '@/lib/money'
import { MAX_QTY, useShop } from '@/store/shop'
import { toast } from '@/store/toasts'
import type { Product } from '@/types'

const sizes = '(min-width: 1280px) 20rem, (min-width: 768px) 33vw, 50vw'

/** One hole per piece in the bag, along the perforation. */
const Punches = ({ n }: { n: number }) => (
  <span className="absolute right-4 -bottom-[7px] z-10 flex gap-1.5">
    {Array.from({ length: Math.min(n, 5) }, (_, i) => (
      <motion.span
        key={i}
        className="size-3.5 rounded-full bg-paper"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 500, damping: 18, delay: 0.15 }}
      />
    ))}
  </span>
)

export function ProductCard({ product, eager }: { product: Product; eager?: boolean }) {
  const { id, brand, name, price, mrp, category, found } = product
  const [open, setOpen] = useState(false)
  const close = useCallback(() => setOpen(false), [])
  const card = useRef<HTMLLIElement>(null)

  const inBag = useShop((s) => s.lines.reduce((n, l) => (l.productId === id ? n + l.qty : n), 0))
  const saved = useShop((s) => s.wished.includes(id))
  const { add, toggleWish } = useShop.getState()

  const addToBag = (variantId: string) => {
    const variant = product.variants.find((v) => v.id === variantId)!
    if (add(id, variantId)) flyToBag(card.current!, category)
    else
      toast(
        `You already have ${MAX_QTY} of ${name}, ${variant.name}. Leave some for the next passenger.`,
      )
    close()
  }

  return (
    <li ref={card} className="group relative flex flex-col">
      <div className="relative">
        <div
          className={`ticket-cut overflow-hidden rounded-t-slip [--cut:100%] ${stock[category]}`}
        >
          {/* Swipe on touch, slide on hover. Same two frames, same markup. */}
          <div
            tabIndex={-1}
            className="flex aspect-square snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] hoverable:overflow-hidden"
          >
            {[false, true].map((closeUp) => (
              <div
                key={String(closeUp)}
                className="size-full shrink-0 snap-start overflow-hidden transition-transform duration-500 ease-brake hoverable:group-hover:-translate-x-full"
              >
                <ProductPhoto product={product} closeUp={closeUp} sizes={sizes} eager={eager} />
              </div>
            ))}
          </div>
        </div>
        <span className="absolute top-3 left-3 rounded-tag bg-ink px-2 pt-1 pb-0.5 text-note font-bold text-white">
          {percentOff(price, mrp)}% off
        </span>
        <button
          aria-pressed={saved}
          aria-label={`Save ${name} for later`}
          onClick={() => toggleWish(id)}
          className="absolute top-1 right-1 grid size-11 place-items-center rounded-full"
        >
          <motion.span
            key={String(saved)}
            initial={{ scale: saved ? 0.6 : 1 }}
            animate={{ scale: 1 }}
          >
            <Icon name="heart" className="size-6" fill={saved ? 'var(--color-signal)' : '#fff'} />
          </motion.span>
        </button>
        <Punches n={inBag} />
      </div>

      <div
        className={`ticket-cut relative flex flex-1 flex-col rounded-b-slip px-3 pt-4 pb-3 [--cut:0%] before:absolute before:inset-x-4 before:top-0 before:border-t-2 before:border-dashed before:border-ink/35 sm:px-4 ${stock[category]}`}
      >
        <p className="text-note font-medium">{brand}</p>
        <h3 className="font-sign text-lead leading-tight sm:text-title">{name}</h3>
        <p className="money mt-1.5 flex flex-wrap items-baseline gap-x-2">
          <span className="text-lead font-bold sm:text-title">{rupees(price)}</span>
          <s className="text-note">
            <span className="sr-only">MRP </span>
            {rupees(mrp)}
          </s>
        </p>
        <p className="narrow mt-2 mb-3 text-note">Found {found}.</p>
        <Button
          className="mt-auto w-full px-2"
          onClick={() => setOpen(true)}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-label={`${inBag ? 'Add another' : 'Add to bag'}: ${name}`}
        >
          {inBag ? 'Add another' : 'Add to bag'}
        </Button>
        {inBag > 0 && <span className="sr-only">{inBag} in your bag</span>}
      </div>

      <VariantPicker
        product={product}
        open={open}
        close={close}
        pick={addToBag}
        cta={<>Add to bag for {rupees(price)}</>}
        popoverClass="inset-x-2 bottom-2"
      />
    </li>
  )
}

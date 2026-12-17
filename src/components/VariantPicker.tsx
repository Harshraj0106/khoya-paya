import { useId, useState, type ReactNode } from 'react'
import { useMedia } from '@/lib/useMedia'
import type { Product } from '@/types'
import { Button } from './Button'
import { Popover } from './Popover'
import { Sheet } from './Sheet'

interface FormProps {
  product: Product
  /** Variant to start on. Defaults to the first. */
  now?: string
  cta: ReactNode
  pick: (variantId: string) => void
}

function VariantForm({ product, now, cta, pick }: FormProps) {
  const [id, setId] = useState(now ?? product.variants[0]!.id)
  const group = useId()

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        pick(id)
      }}
    >
      <fieldset>
        <legend className="mb-2 font-semibold">{product.variantLabel}</legend>
        <div className="flex flex-wrap gap-2">
          {product.variants.map((v) => (
            <label
              key={v.id}
              className="inline-flex min-h-11 items-center gap-2 rounded-tag border-2 border-line px-3 font-medium has-checked:border-ink has-checked:bg-ink has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-coach"
            >
              <input
                type="radio"
                className="sr-only"
                name={group}
                value={v.id}
                checked={id === v.id}
                onChange={() => setId(v.id)}
              />
              {v.hex && (
                <span
                  className="size-4 rounded-full border border-white ring-1 ring-edge"
                  style={{ background: v.hex }}
                />
              )}
              {v.name}
            </label>
          ))}
        </div>
      </fieldset>
      <Button type="submit" className="mt-4 w-full">
        {cta}
      </Button>
    </form>
  )
}

interface Props extends FormProps {
  open: boolean
  close: () => void
  popoverClass?: string
}

/** Bottom sheet on phones, popover next to the button from tablet up. */
export function VariantPicker({ open, close, popoverClass, ...form }: Props) {
  const wide = useMedia('(min-width: 768px)')
  const title = form.product.name

  if (wide)
    return open ? (
      <Popover
        label={`Choose ${form.product.variantLabel.toLowerCase()} for ${title}`}
        close={close}
        className={popoverClass}
      >
        <VariantForm {...form} />
      </Popover>
    ) : null

  return (
    <Sheet open={open} close={close} title={title}>
      <VariantForm {...form} />
    </Sheet>
  )
}

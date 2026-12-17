import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useToasts, type Toast } from '@/store/toasts'
import { Icon } from './icons'

function Item({ toast }: { toast: Toast }) {
  const close = useToasts((s) => s.close)
  const [held, hold] = useState(false)

  // Anything with an Undo gets longer, and nothing leaves while it's hovered or focused.
  useEffect(() => {
    if (held) return
    const t = setTimeout(() => close(toast.id), toast.action ? 7000 : 5000)
    return () => clearTimeout(t)
  }, [held, close, toast])

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: 40 }}
      transition={{ duration: 0.25 }}
      onPointerEnter={() => hold(true)}
      onPointerLeave={() => hold(false)}
      onFocus={() => hold(true)}
      onBlur={() => hold(false)}
      className="pointer-events-auto flex w-full items-center gap-1 rounded-slip bg-ink py-1 pr-1 pl-4 text-white"
    >
      <p className="flex-1 py-2 text-[0.9375rem] leading-snug">{toast.text}</p>
      {toast.action && (
        <button
          className="min-h-11 rounded-tag px-3 font-bold text-board underline underline-offset-4"
          onClick={() => {
            toast.action!.run()
            close(toast.id)
          }}
        >
          {toast.action.label}
        </button>
      )}
      <button
        className="grid size-11 place-items-center rounded-tag"
        aria-label="Dismiss"
        onClick={() => close(toast.id)}
      >
        <Icon name="close" className="size-4" />
      </button>
    </motion.li>
  )
}

export function Toasts() {
  const list = useToasts((s) => s.list)
  return (
    <ul
      aria-live="polite"
      className="pointer-events-none fixed right-4 bottom-[calc(var(--foot)+var(--bar,0px)+0.75rem)] left-4 z-40 mx-auto flex max-w-md flex-col gap-2 print:hidden"
    >
      <AnimatePresence>
        {list.map((t) => (
          <Item key={t.id} toast={t} />
        ))}
      </AnimatePresence>
    </ul>
  )
}

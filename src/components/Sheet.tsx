import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useId, useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { useFocusTrap } from '@/lib/useFocusTrap'
import { Icon } from './icons'

interface PanelProps {
  title: string
  close: () => void
  children: ReactNode
}

function Panel({ title, close, children }: PanelProps) {
  const box = useRef<HTMLDivElement>(null)
  const id = useId()
  useFocusTrap(box, close)

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => void (document.body.style.overflow = '')
  }, [])

  // When the content is swapped (list to form), focus would otherwise fall out of the dialog.
  useEffect(() => {
    if (!box.current?.contains(document.activeElement)) box.current?.focus()
  }, [title])

  return (
    // Stops above the footer, which has to stay visible even here.
    <motion.div
      className="fixed inset-x-0 top-0 bottom-(--foot) z-40 flex items-end justify-center bg-ink/60 md:items-center md:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onPointerDown={(e) => e.target === e.currentTarget && close()}
    >
      <motion.div
        ref={box}
        role="dialog"
        aria-modal="true"
        aria-labelledby={id}
        tabIndex={-1}
        className="flex max-h-[92%] w-full flex-col rounded-t-slip bg-white md:max-h-full md:max-w-lg md:rounded-slip"
        initial={{ y: 60 }}
        animate={{ y: 0 }}
        exit={{ y: 60 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="flex items-center justify-between gap-4 border-b-2 border-dashed border-line py-2 pr-2 pl-5">
          <h2 id={id} className="pt-1 font-sign text-title">
            {title}
          </h2>
          <button
            className="grid size-11 place-items-center rounded-tag"
            aria-label="Close"
            onClick={close}
          >
            <Icon name="close" />
          </button>
        </div>
        <div className="overflow-y-auto overscroll-contain p-5">{children}</div>
      </motion.div>
    </motion.div>
  )
}

export const Sheet = ({ open, ...rest }: PanelProps & { open: boolean }) =>
  createPortal(<AnimatePresence>{open && <Panel {...rest} />}</AnimatePresence>, document.body)

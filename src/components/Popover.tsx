import { motion } from 'framer-motion'
import { useEffect, useRef, type ReactNode } from 'react'
import { cx } from '@/lib/cx'
import { useFocusTrap } from '@/lib/useFocusTrap'

interface Props {
  label: string
  close: () => void
  className?: string
  children: ReactNode
}

export function Popover({ label, close, className, children }: Props) {
  const box = useRef<HTMLDivElement>(null)
  useFocusTrap(box, close)

  useEffect(() => {
    const away = (e: PointerEvent) => !box.current?.contains(e.target as Node) && close()
    document.addEventListener('pointerdown', away)
    return () => document.removeEventListener('pointerdown', away)
  }, [close])

  return (
    <motion.div
      ref={box}
      role="dialog"
      aria-label={label}
      tabIndex={-1}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.16 }}
      className={cx('absolute z-20 rounded-slip border-2 border-ink bg-white p-4', className)}
    >
      {children}
    </motion.div>
  )
}

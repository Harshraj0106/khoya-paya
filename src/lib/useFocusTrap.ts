import { useEffect, useRef, type RefObject } from 'react'

const focusable =
  'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex="0"]'

/** Keeps Tab inside `box`, closes on Escape, and hands focus back to whoever opened it. */
export function useFocusTrap(box: RefObject<HTMLElement | null>, close: () => void) {
  const latest = useRef(close)
  latest.current = close

  useEffect(() => {
    const el = box.current
    if (!el) return
    const opener = document.activeElement as HTMLElement | null
    const stops = () => [...el.querySelectorAll<HTMLElement>(focusable)]
    const first = el.querySelector<HTMLElement>('input:checked, input:not(:disabled)') ?? stops()[0]
    ;(first ?? el).focus({ preventScroll: true })

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        latest.current()
      }
      if (e.key !== 'Tab') return
      const all = stops()
      if (!all.length) return e.preventDefault()
      const edge = e.shiftKey ? all[0] : all.at(-1)
      if (document.activeElement === edge) {
        e.preventDefault()
        ;(e.shiftKey ? all.at(-1) : all[0])?.focus()
      }
    }
    el.addEventListener('keydown', onKey)
    return () => {
      el.removeEventListener('keydown', onKey)
      if (opener?.isConnected) opener.focus({ preventScroll: true })
    }
  }, [box])
}

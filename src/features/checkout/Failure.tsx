import { useEffect, useRef } from 'react'
import { Button } from '@/components/Button'

/** Takes focus when it appears, so nobody has to hunt for what happened. */
export function Failure({ message }: { message: string }) {
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    box.current?.focus({ preventScroll: true })
    box.current?.scrollIntoView({ block: 'center' })
  }, [])

  return (
    <div
      ref={box}
      role="alert"
      tabIndex={-1}
      className="mb-8 rounded-slip border-2 border-signal p-4 sm:p-5"
    >
      <h2 className="text-title font-bold text-signal">The payment didn't go through</h2>
      <p className="mt-1">
        {message} Your details are still here, so you can try again or pay another way.
      </p>
      <Button type="submit" form="pay" className="mt-3">
        Try again
      </Button>
    </div>
  )
}

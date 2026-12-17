import { useEffect, useRef, useState } from 'react'
import { useBlocker } from 'react-router-dom'
import { pay as charge, PaymentError, tokenise } from '@/api/payments'
import { makeOrder } from '@/lib/order'
import { lastPayFrom, useShop } from '@/store/shop'

type Stage = 'idle' | 'paying' | 'paid'

export function usePlaceOrder() {
  const [stage, setStage] = useState<Stage>('idle')
  const [error, setError] = useState('')
  const [triedToLeave, setTried] = useState(false)
  // State updates a render late, which is long enough for a second tap. A ref isn't.
  const busy = useRef(false)

  const blocker = useBlocker(() => busy.current)
  useEffect(() => {
    if (blocker.state !== 'blocked') return
    setTried(true)
    blocker.reset()
  }, [blocker])

  useEffect(() => {
    if (stage !== 'paying') return
    const stay = (e: BeforeUnloadEvent) => e.preventDefault()
    addEventListener('beforeunload', stay)
    return () => removeEventListener('beforeunload', stay)
  }, [stage])

  async function submit(parts: Parameters<typeof makeOrder>[0]) {
    if (busy.current) return
    busy.current = true
    setStage('paying')
    setError('')
    setTried(false)
    try {
      await charge(tokenise(parts.pay))
      busy.current = false
      setStage('paid')
      useShop.getState().placeOrder(makeOrder(parts), lastPayFrom(parts.pay))
    } catch (e) {
      busy.current = false
      setStage('idle')
      setError(
        e instanceof PaymentError ? e.message : 'We lost the connection. Nothing was charged.',
      )
    }
  }

  return { stage, error, triedToLeave, submit }
}

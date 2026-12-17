import { useState } from 'react'
import { Button } from '@/components/Button'
import { checkCode } from '@/lib/coupons'
import type { Coupon } from '@/types'

interface Props {
  coupons: Coupon[]
  value: number
  apply: (c: Coupon) => void
}

export function CodeForm({ coupons, value, apply }: Props) {
  const [code, setCode] = useState('')
  const [error, setError] = useState('')

  return (
    <form
      noValidate
      className="rounded-slip bg-white p-5"
      onSubmit={(e) => {
        e.preventDefault()
        const r = checkCode(code, coupons, value)
        if (r.ok) apply(r.coupon)
        else setError(r.error)
      }}
    >
      <label htmlFor="code" className="font-semibold">
        Got a code?
      </label>
      <div className="mt-2 flex gap-2">
        <input
          id="code"
          value={code}
          onChange={(e) => {
            setCode(e.target.value)
            setError('')
          }}
          placeholder="Type it here"
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          enterKeyHint="go"
          aria-invalid={!!error}
          aria-describedby="code-error"
          className="min-h-11 w-full min-w-0 rounded-tag border-2 border-edge px-3 uppercase placeholder:normal-case placeholder:text-soft aria-invalid:border-signal"
        />
        <Button type="submit">Apply</Button>
      </div>
      <p
        id="code-error"
        role="alert"
        className="mt-2 text-note font-semibold text-signal empty:hidden"
      >
        {error}
      </p>
    </form>
  )
}

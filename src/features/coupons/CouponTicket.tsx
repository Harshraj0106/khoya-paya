import { useState } from 'react'
import { Button } from '@/components/Button'
import { Icon } from '@/components/icons'
import { couponIssue, couponWorth, issueText } from '@/lib/coupons'
import { cx } from '@/lib/cx'
import { shortDate } from '@/lib/dates'
import { rupees } from '@/lib/money'
import { toast } from '@/store/toasts'
import type { Coupon } from '@/types'

function CopyCode({ code }: { code: string }) {
  const [done, setDone] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setDone(true)
      setTimeout(() => setDone(false), 1800)
    } catch {
      toast(`Your browser won't let us copy. The code is ${code}.`)
    }
  }
  return (
    <button
      onClick={copy}
      aria-label={done ? `${code} copied` : `Copy code ${code}`}
      className="inline-flex min-h-11 items-center gap-2 rounded-tag border-2 border-dashed border-ink px-2.5 font-bold"
    >
      {code}
      <Icon name={done ? 'check' : 'copy'} className="size-4" />
    </button>
  )
}

interface Props {
  coupon: Coupon
  value: number
  best?: boolean
  applied?: boolean
  apply: (c: Coupon) => void
  remove: () => void
}

export function CouponTicket({ coupon: c, value, best, applied, apply, remove }: Props) {
  const issue = couponIssue(c, value)

  return (
    <li>
      <article
        aria-label={c.title}
        className={cx(
          'ticket-cut-x flex rounded-slip [--cut:5rem] sm:[--cut:8rem]',
          issue ? 'bg-line' : 'bg-stock-machines',
        )}
      >
        <p className="grid w-20 shrink-0 content-center border-r-2 border-dashed border-ink/40 text-center font-sign sm:w-32">
          <span className="money text-lead sm:text-head">
            {c.kind === 'flat' ? rupees(c.amount) : `${c.percent}%`}
          </span>
          <span className="text-lead leading-none">off</span>
        </p>

        <div className="min-w-0 flex-1 px-4 pt-4 pb-1 sm:px-6">
          <div className="sm:flex sm:items-center sm:justify-between sm:gap-6">
            <div>
              {best && (
                <p className="mb-2 w-fit rounded-tag bg-ink px-2 pt-1 pb-0.5 text-note font-bold text-white">
                  Best offer for this bag
                </p>
              )}
              <h3 className="text-lead leading-snug font-bold">{c.title}</h3>
              <p className="text-note">{c.description}</p>
              <p className="mt-1.5 text-note font-medium">
                On orders of {rupees(c.minOrder)} or more.
                {issue?.why !== 'expired' && (
                  <span className="whitespace-nowrap"> Valid till {shortDate(c.expiresAt)}.</span>
                )}
              </p>

              {issue ? (
                <p className="mt-2 flex items-center gap-2 font-bold">
                  <Icon name="lock" className="size-4" />
                  {issueText(issue)}
                </p>
              ) : (
                <p className="mt-2 font-bold text-go">
                  Saves you <span className="money">{rupees(couponWorth(c, value))}</span> right now
                </p>
              )}
            </div>
            <div className="mt-3 flex shrink-0 items-center gap-2.5 sm:mt-0">
              <CopyCode code={c.code} />
              {applied ? (
                <Button look="outline" onClick={remove}>
                  Remove
                </Button>
              ) : (
                !issue && (
                  <Button onClick={() => apply(c)} aria-label={`Apply ${c.code}`}>
                    Apply
                  </Button>
                )
              )}
            </div>
          </div>

          <details className="group mt-1">
            <summary className="flex min-h-11 w-fit cursor-pointer list-none items-center gap-1.5 text-note font-semibold">
              Terms
              <Icon name="down" className="size-3.5 transition-transform group-open:rotate-180" />
            </summary>
            <ul className="list-disc space-y-1 pb-1 pl-5 text-note">
              {c.terms.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </details>
        </div>
      </article>
    </li>
  )
}

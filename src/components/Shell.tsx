import { useEffect, useRef } from 'react'
import { Outlet, ScrollRestoration, useLocation } from 'react-router-dom'
import { useCatalog } from '@/store/catalog'
import { useCouponGuard } from '@/store/useCouponGuard'
import { Button } from './Button'
import { EmptyState } from './EmptyState'
import { FlyingTickets } from './FlyingTicket'
import { Footer } from './Footer'
import { Header } from './Header'
import { Toasts } from './Toasts'

export function Shell() {
  const { pathname } = useLocation()
  const { status, load } = useCatalog()
  const main = useRef<HTMLElement>(null)
  const last = useRef(pathname)
  useCouponGuard()

  useEffect(() => void load(), [load])

  // A new screen should be announced from its top, not from wherever the old link was.
  useEffect(() => {
    if (last.current === pathname) return
    last.current = pathname
    main.current?.focus({ preventScroll: true })
  }, [pathname])

  return (
    <div className="flex min-h-dvh flex-col pb-[calc(var(--foot)+var(--bar,0px))]">
      <a
        href="#main"
        className="sr-only z-50 rounded-tag bg-ink p-3 text-white focus:not-sr-only focus:absolute"
      >
        Skip to content
      </a>
      <Header />
      <main
        id="main"
        ref={main}
        tabIndex={-1}
        className="flex flex-1 flex-col outline-none focus-visible:shadow-none"
      >
        {status === 'failed' ? (
          <EmptyState
            as="h1"
            title="The cloakroom is shut"
            action={<Button onClick={load}>Try again</Button>}
          >
            We couldn't load the shelves. Check your connection and knock once more.
          </EmptyState>
        ) : (
          <Outlet />
        )}
      </main>
      <Toasts />
      <FlyingTickets />
      <Footer />
      <ScrollRestoration />
    </div>
  )
}

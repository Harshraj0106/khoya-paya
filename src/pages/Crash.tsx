import { Button } from '@/components/Button'
import { EmptyState } from '@/components/EmptyState'
import { Footer } from '@/components/Footer'

/** Last resort. Rendered outside the shell, because the shell may be what broke. */
export const Crash = () => (
  <main className="pb-(--foot)">
    <title>Something broke, Khoya Paya</title>
    <EmptyState
      as="h1"
      title="We've derailed"
      action={<Button onClick={() => location.assign('/')}>Reload the shop</Button>}
    >
      Something on this page broke. Your bag is saved and will be there when you get back.
    </EmptyState>
    <Footer />
  </main>
)

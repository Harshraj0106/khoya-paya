import { Link } from 'react-router-dom'
import { buttonClass } from '@/components/Button'
import { EmptyState } from '@/components/EmptyState'

export const NotFound = () => (
  <>
    <title>Page not found, Khoya Paya</title>
    <EmptyState
      as="h1"
      title="Even we can't find this page"
      action={
        <Link to="/" className={buttonClass()}>
          Back to the shop
        </Link>
      }
    >
      And finding lost things is the whole job. The link may be old or mistyped.
    </EmptyState>
  </>
)

import { AnimatePresence, motion } from 'framer-motion'
import { Link, useLocation } from 'react-router-dom'
import { useShop } from '@/store/shop'
import { useBag } from '@/store/useBag'
import { Icon } from './icons'

const Logo = () => (
  <Link to="/" className="flex min-h-11 items-center" aria-label="Khoya Paya, back to the shop">
    <span className="flex items-baseline gap-2 rounded-tag border-[2.5px] border-ink bg-board px-2.5 pt-1.5 pb-0.5 font-sign text-title leading-none whitespace-nowrap sm:text-[1.625rem]">
      <span lang="hi">खोया पाया</span>
      <span className="hidden min-[480px]:inline">Khoya Paya</span>
    </span>
  </Link>
)

const Count = ({ n }: { n: number }) => (
  <span className="money absolute -top-0.5 -right-0.5 grid h-5 min-w-5 place-items-center overflow-hidden rounded-full bg-coach px-1 text-note leading-none font-bold text-white">
    <AnimatePresence mode="popLayout" initial={false}>
      <motion.span
        key={n}
        initial={{ y: 14 }}
        animate={{ y: 0 }}
        exit={{ y: -14 }}
        transition={{ duration: 0.22 }}
      >
        {n}
      </motion.span>
    </AnimatePresence>
  </span>
)

const iconLink = 'relative grid size-11 place-items-center rounded-tag hover:bg-sky'

export function Header() {
  const calm = useLocation().pathname === '/checkout'
  const { status, totals } = useBag()
  const remembered = useShop((s) => s.lines.reduce((n, l) => n + l.qty, 0))
  // Trust what was saved until the catalogue is in, then count only what can really be bought.
  const count = status === 'ready' ? totals.count : remembered
  const wished = useShop((s) => s.wished.length)
  const things = `${count} ${count === 1 ? 'item' : 'items'}`

  return (
    <header className="sticky top-0 z-30 border-b-[3px] border-ink bg-white print:hidden">
      <div className="mx-auto flex h-16 max-w-page items-center justify-between gap-3 px-4 sm:px-8">
        <Logo />
        {calm ? (
          <p className="flex items-center gap-2 text-note font-semibold text-go">
            <Icon name="lock" /> Demo, no money moves
          </p>
        ) : (
          <nav aria-label="Saved items and bag" className="flex items-center gap-1">
            <Link to="/?saved=1" className={iconLink} aria-label={`Saved for later, ${wished}`}>
              <Icon name="heart" className="size-6" />
              {wished > 0 && <Count n={wished} />}
            </Link>
            <Link to="/bag" id="bag-link" className={iconLink} aria-label={`Your bag, ${things}`}>
              <Icon name="bag" className="size-6" />
              {count > 0 && <Count n={count} />}
            </Link>
          </nav>
        )}
      </div>
      <p className="sr-only" role="status">
        {things} in your bag
      </p>
    </header>
  )
}

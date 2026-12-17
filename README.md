# Khoya Paya

A shop for things people left on trains. Five screens, from browsing to "order placed", built for the Quickeee engineering assignment.

- **Live:** _add link_
- **Video:** _add link_

![The listing on desktop](screenshots/desktop/01-listing.png)

## Run it

Needs Node 20.19 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check and build to dist/
npm run preview    # serve the build
```

## Try these

| To see | Do this |
| --- | --- |
| A failed payment and retry | Pay with UPI ID `fail@upi`, or card `4000 0000 0000 0002` |
| A successful card | `4111 1111 1111 1111`, any future expiry, any CVV |
| Brand detection | Start a card with `4`, `55` or `65` |
| A coupon dropping itself | Apply `PEHLA200`, then lower the quantity until the bag is under ₹999 |
| Three different code errors | `NOPE`, `MONSOON25` (expired), `TATKAL500` (minimum) |
| Cash on delivery switched off | Add the typewriter, ₹12,499 |

Payments are mocked. No card details are stored or sent anywhere.

## Stack

| Choice | Why |
| --- | --- |
| Vite, React, TypeScript (strict) | Fast to work in, and strict types catch missing cases in payment and coupon logic |
| React Router | Real URLs for each screen, plus a blocker to guard Back during payment |
| Tailwind with custom tokens | The defaults are switched off; every colour, size and radius is defined in `src/styles.css` |
| Zustand with persist | Small, and the bag survives a refresh with one line |
| Framer Motion | Exit animations and layout shifts, with reduced motion respected |
| Vitest, Testing Library, Playwright, axe | Rules, components, full flow and accessibility |

## Tests

```bash
npm test                          # pricing, coupons, forms, store, screens
npx playwright install chromium   # once
npm run e2e                       # full flow, plus axe and overflow checks at 4 widths
npm run shots                     # regenerate screenshots/
npm run lint
```

## Structure

```
src/
  api/          mock API: products, coupons, payments, with real delays
  data/         JSON for products, coupons and banks
  lib/          pure logic and its tests: pricing, coupons, card, address, payment
  store/        Zustand: bag, catalogue, toasts, coupon guard
  components/   shared UI, and art/ for the fallback illustrations
  features/     listing, bag, coupons, checkout, success
  pages/        one file per screen, mostly composition
e2e/            flow, accessibility sweep, screenshots
```

All amounts come from `getTotals` in [`src/lib/pricing.ts`](src/lib/pricing.ts). Components only ever multiply one line's price by its quantity for display.

## Deploy

Import the repo in Vercel and accept the Vite defaults. `vercel.json` sends every path to `index.html`, so refreshing `/checkout` works. Or run `npx vercel --prod`.

## More

- [DESIGN.md](DESIGN.md): the visual direction
- [DECISIONS.md](DECISIONS.md): every judgement call and its reason
- [THOUGHT_PROCESS.md](THOUGHT_PROCESS.md): how it came together, limits, what's next
- [screenshots/](screenshots): all screens and key states, mobile and desktop

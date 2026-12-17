# Khoya Paya

A shop for things people left on trains. Five screens, from browsing to "order placed", built for the Quickeee engineering assignment.

- **Live:** https://khoya-paya-eta.vercel.app
- **Video:** _add link_

![The listing on desktop](screenshots/desktop/01-listing.png)

[See every screen](#screenshots)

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

## Screenshots

Desktop is 1440px wide, mobile is 375px. The drawings are the built-in fallbacks: these were captured without access to Unsplash, so the product photos aren't shown. `npm run shots` retakes them all.

### 01 Product listing

**First view**

<p>
  <img src="screenshots/desktop/01-listing.png" width="74%" alt="Product listing on desktop: First view" />
  <img src="screenshots/mobile/01-listing.png" width="21%" alt="Product listing on mobile: First view" />
</p>

**Product tickets**

<p>
  <img src="screenshots/desktop/01-listing-grid.png" width="74%" alt="Product listing on desktop: Product tickets" />
  <img src="screenshots/mobile/01-listing-grid.png" width="21%" alt="Product listing on mobile: Product tickets" />
</p>

**Choosing a variant: popover on desktop, sheet on phones**

<p>
  <img src="screenshots/desktop/01-listing-variant.png" width="74%" alt="Product listing on desktop: Choosing a variant: popover on desktop, sheet on phones" />
  <img src="screenshots/mobile/01-listing-variant.png" width="21%" alt="Product listing on mobile: Choosing a variant: popover on desktop, sheet on phones" />
</p>

**No results**

<p>
  <img src="screenshots/desktop/01-listing-no-results.png" width="74%" alt="Product listing on desktop: No results" />
  <img src="screenshots/mobile/01-listing-no-results.png" width="21%" alt="Product listing on mobile: No results" />
</p>

### 02 Bag

**Items, coupon and price breakdown**

<p>
  <img src="screenshots/desktop/02-bag.png" width="74%" alt="Bag on desktop: Items, coupon and price breakdown" />
  <img src="screenshots/mobile/02-bag.png" width="21%" alt="Bag on mobile: Items, coupon and price breakdown" />
</p>

**Empty bag**

<p>
  <img src="screenshots/desktop/02-bag-empty.png" width="74%" alt="Bag on desktop: Empty bag" />
  <img src="screenshots/mobile/02-bag-empty.png" width="21%" alt="Bag on mobile: Empty bag" />
</p>

### 03 Coupons

**Available, best offer first**

<p>
  <img src="screenshots/desktop/03-coupons.png" width="74%" alt="Coupons on desktop: Available, best offer first" />
  <img src="screenshots/mobile/03-coupons.png" width="21%" alt="Coupons on mobile: Available, best offer first" />
</p>

**Unavailable, each with its reason**

<p>
  <img src="screenshots/desktop/03-coupons-unavailable.png" width="74%" alt="Coupons on desktop: Unavailable, each with its reason" />
  <img src="screenshots/mobile/03-coupons-unavailable.png" width="21%" alt="Coupons on mobile: Unavailable, each with its reason" />
</p>

**A code that doesn't qualify yet**

<p>
  <img src="screenshots/desktop/03-coupons-code-error.png" width="74%" alt="Coupons on desktop: A code that doesn't qualify yet" />
  <img src="screenshots/mobile/03-coupons-code-error.png" width="21%" alt="Coupons on mobile: A code that doesn't qualify yet" />
</p>

### 04 Checkout

**Address, delivery slot and order summary**

<p>
  <img src="screenshots/desktop/04-checkout.png" width="74%" alt="Checkout on desktop: Address, delivery slot and order summary" />
  <img src="screenshots/mobile/04-checkout.png" width="21%" alt="Checkout on mobile: Address, delivery slot and order summary" />
</p>

**Card brand detection and an expiry error**

<p>
  <img src="screenshots/desktop/04-checkout-card.png" width="74%" alt="Checkout on desktop: Card brand detection and an expiry error" />
  <img src="screenshots/mobile/04-checkout-card.png" width="21%" alt="Checkout on mobile: Card brand detection and an expiry error" />
</p>

**Cash on delivery switched off above the limit**

<p>
  <img src="screenshots/desktop/04-checkout-cod-disabled.png" width="74%" alt="Checkout on desktop: Cash on delivery switched off above the limit" />
  <img src="screenshots/mobile/04-checkout-cod-disabled.png" width="21%" alt="Checkout on mobile: Cash on delivery switched off above the limit" />
</p>

**Processing**

<p>
  <img src="screenshots/desktop/04-checkout-processing.png" width="74%" alt="Checkout on desktop: Processing" />
  <img src="screenshots/mobile/04-checkout-processing.png" width="21%" alt="Checkout on mobile: Processing" />
</p>

**Failed payment with retry**

<p>
  <img src="screenshots/desktop/04-checkout-failed.png" width="74%" alt="Checkout on desktop: Failed payment with retry" />
  <img src="screenshots/mobile/04-checkout-failed.png" width="21%" alt="Checkout on mobile: Failed payment with retry" />
</p>

### 05 Success

**Order placed**

<p>
  <img src="screenshots/desktop/05-success.png" width="74%" alt="Success on desktop: Order placed" />
  <img src="screenshots/mobile/05-success.png" width="21%" alt="Success on mobile: Order placed" />
</p>

## More

- [DESIGN.md](DESIGN.md): the visual direction
- [DECISIONS.md](DECISIONS.md): every judgement call and its reason
- [THOUGHT_PROCESS.md](THOUGHT_PROCESS.md): how it came together, limits, what's next

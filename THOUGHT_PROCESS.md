# Thought process

## Direction

"Sell whatever you want" made me look for a shop where the product copy could carry some character. Railway lost property fits: every item has a reason to be there, and the setting already has a strong visual language that isn't e-commerce. The yellow nameboard, card tickets, the blue coach and the ticket punch gave me the palette, the card shape and the animations without inventing decoration.

I kept the loudness in one place, the nameboard, and let the rest stay flat. Checkout deliberately drops the ticket colours and the jokes. People forgive a shop for being playful until it asks for their card.

## How I built it

I started with the money. `getTotals` and the coupon rules were written and tested before any screen existed, and every screen only displays what that function returns. Most "totals don't match" bugs come from a second place doing arithmetic, so there isn't one.

After that, the order was store, listing, bag, coupons, checkout, success. The commits follow that order.

## Trade-offs

- **Zustand over Context or Redux.** Persisting and reading the bag outside React (Undo, two open tabs) are both one-liners. Redux would be more ceremony than this needs.
- **My own sheet, popover and focus trap instead of a library.** It is about 150 lines and fits the footer rule exactly. In a larger app I'd use Radix or React Aria and style that.
- **Native radios, selects and `<details>`** wherever possible. Less to style freely, but keyboard and screen reader behaviour comes free.
- **One-ink photos.** Shoppers see the true colours only on hover or swipe. In return, 16 unrelated stock photos look like one catalogue.

## What testing caught

- A colour token and a type-size token had the same name, which turned headings yellow.
- A malformed saved bag crashed the whole app. Storage is now tidied on load.
- The header counted a product that no longer existed while the bag showed empty.
- Removing a row dropped keyboard focus to the top of the page.

## Honest limitations

- Stock isn't modelled, so nothing can sell out.
- There's no product page, order history or login.
- Product photos are hotlinked from Unsplash. If one is ever taken down, its illustration shows instead.
- Accessibility was checked with axe, keyboard-only runs and code review, not with a real screen reader session.
- JavaScript ships as one bundle. Splitting checkout out would help slow phones.

## With more time

- A screen reader pass with NVDA and TalkBack.
- Per-variant stock and price, then a "last one" state.
- Route-level code splitting and self-hosted images.
- Visual regression tests on top of the screenshot script.

## AI use

AI tools were used to build this, which the brief allows.

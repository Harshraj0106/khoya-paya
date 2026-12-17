# Decisions

What was ambiguous, what I chose, and why.

## Money

- **Order value means selling price × quantity, before any coupon.** Delivery and coupon minimums are both judged on it, so there is one number to reason about.
- **The ₹999 free-delivery line is checked before the coupon.** Otherwise applying ₹200 off could add a ₹49 fee, which feels like a punishment for using a coupon. "Add ₹X more" uses the same rule.
- **Exactly ₹999 is free.** The brief says "above ₹999" in one place. Including ₹999 is what shoppers expect.
- **Cash on delivery is judged on the final amount**, since that is the cash handed over. Exactly ₹5,000 is not allowed ("under ₹5,000").
- **Percentage coupons round down** to the rupee.
- **"You're saving" is MRP discount plus coupon.** Free delivery isn't counted, because claiming it would inflate the number.
- **`getTotals` re-checks the coupon itself.** Even in the moment before the UI removes an invalid coupon, no screen can show a wrong total.

## Bag

- **Only ids and quantities are saved.** Prices come from the catalogue each time, so a saved bag can't hold an old price.
- **1 to 5 per line.** Minus stops at 1, because removing has its own button with an Undo.
- **Changing to a variant that's already in the bag merges the lines** and says so, including when the limit of 5 trims the total.
- **Undo also restores the coupon** if removing the item had knocked it off.
- **All variants of a product cost the same.** Per-variant pricing would add a lot of UI for little in this brief.

## Coupons

- **Expiry is stored as days from today** and lasts until midnight, so reviewers always see live and expired coupons.
- **Best offer is whichever takes the most rupees off this bag.** A tie goes to the one that expires first.
- **Unavailable coupons are sorted by how close they are**, with expired ones last.

## Checkout and success

- **The bag is emptied in the same write that saves the order.** The brief has "Continue shopping" do this, and it still does, but waiting for that click would leave a paid-for bag behind if someone closed the tab. It could then be paid for twice.
- **The success screen reads a saved snapshot**, so refresh works and nothing is recalculated.
- **Card details live only in component state.** The mock API receives "will it work", never a number. Only the last four digits and brand reach storage. UPI IDs are stored masked.
- **Last used method remembers the kind, app, bank or saved card**, never anything typed.
- **`fail@upi` and card `4000 0000 0000 0002` always fail.** Both are mentioned on screen so reviewers don't have to hunt.
- **RuPay is matched on 60, 65, 81, 82, 508, 353 and 356.** Some of these overlap with Discover and JCB, which an Indian store would see far less often.
- **The receipt is a self-contained HTML file.** It opens and prints anywhere without adding a PDF library.

## Interface

- **No product page.** The brief asks for five screens, so variant choice happens from the card.
- **The second image is a full-colour close-up of the same photo**, not a different photo. Two stock photos of two different radios would be misleading.
- **Every product has a hand-drawn fallback** that follows the chosen variant's colour. If Unsplash is slow or blocked, the shop still looks finished.
- **Filters live in the URL**, so refresh, Back and sharing all work.
- **Fonts are the Google Fonts files, self-hosted through Fontsource.** One less third-party request and no flash from another domain.
- **The footer sits above dialogs and the payment overlay too**, because the brief says "always visible".

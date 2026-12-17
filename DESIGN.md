# Design direction

**Khoya Paya** (खोया पाया, "lost and found") is a made-up railway lost-property office. Things get left on trains, wait 90 days in the cloakroom, and then go on sale.

## Mood

An Indian railway platform, not a shopping app. The references are physical: the yellow station nameboard with its Hindi and English names, small card tickets printed in one ink, the blue coach with a pale stripe, and the ticket collector's punch. The copy is dry and specific, the way a clerk who has seen 4,000 umbrellas would talk.

## The one loud thing

The nameboard. Yellow means "you are here" and is used for nothing else: the logo, the hero board, page titles, the current stop on the route line, and the focus of a selected choice. Everything around it stays flat and quiet. No shadows on cards, no gradients.

## Colour

| Token | Hex | Job |
| --- | --- | --- |
| `board` | `#FFC814` | Wayfinding only |
| `ink` | `#17233B` | Text, outlines, the single printing ink |
| `coach` | `#1B4F91` | Every action: buttons, links, focus ring |
| `sky` | `#C5DEEC` | The hero, the coach stripe, Carry tickets |
| `paper` | `#F3F7FA` | Page background, cool rather than cream |
| `signal` | `#B3131B` | Errors |
| `go` | `#0B6140` | Savings, free delivery, success |

Ticket stock is colour-coded by category, as card tickets were by class: sky for Carry, pink `#F7BFCB` for Wear, mint `#AEDCC0` for Machines, apricot `#FFBE85` for Pastimes.

## Type

- **Yatra One** for names, boards and totals. It was drawn from the hand-painted signs of Mumbai's local trains and covers Devanagari and Latin, so the two scripts on a board really match.
- **Anek Latin** (variable) for everything else. Its width axis does the work a second family would: condensed for found-notes and small print, normal for reading, slightly wide for buttons. Tabular figures wherever money lines up.

Scale: 13, 16, 18, 22, 30, 44, then a fluid sign size. Sentence case throughout.

## Layout

- Product cards are tickets: coloured stock, a perforation, side notches. The photo is printed on the stock in one ink, so 16 photos from 16 photographers look like one set. Hover or swipe shows a close-up in full colour.
- Bag and price breakdown are slips of white paper with perforated edges.
- From Bag onwards a route line shows the five stops, because this part really is a sequence.

## Motion

Motion answers something the shopper did, and it uses objects from the concept.

- Add to bag: a ticket in that product's colour flies to the bag and the count ticks over.
- Coupon applied: a rubber stamp lands on the coupon ticket.
- Order placed: the punch bites the ticket and the paper dots fall.
- One unprompted moment: the coach pulls in behind the nameboard on first load.

With `prefers-reduced-motion`, things appear in their final place.

## Checkout is the exception

Same type, same ink, but white paper, no ticket colours, no jokes in the form, and yellow reduced to a thin rule. The shopper is deciding whether to trust us, so the screen lowers its voice.

## How errors read

Say what is wrong and what fixes it, in one sentence. "That's 9 digits. Indian mobile numbers have 10." Never "Invalid input".

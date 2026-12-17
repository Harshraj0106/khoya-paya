import type { Order } from '@/types'
import { spokenPhone } from './address'
import { dateTime, longDate } from './dates'
import { rupees } from './money'

// Names and addresses are typed by the shopper, so they're escaped before going into a file.
const esc = (s: string) =>
  s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!)

export const paidLabel = (o: Order) => (o.cod ? 'To pay on delivery' : 'Amount paid')

export const receiptText = (o: Order) =>
  [
    `Khoya Paya order ${o.id}`,
    ...o.items.map((i) => `${i.qty} × ${i.name} (${i.variant}), ${rupees(i.price * i.qty)}`),
    `${paidLabel(o)}: ${rupees(o.totals.payable)}`,
    `Arriving ${longDate(o.deliverOn)}, ${o.deliverBetween}`,
  ].join('\n')

/** One self-contained page: opens anywhere, prints cleanly, needs no PDF library. */
export function receiptHtml(o: Order) {
  const { totals: t, address: a } = o
  const row = (k: string, v: string) => `<tr><td>${k}</td><td>${v}</td></tr>`
  return `<!doctype html><html lang="en-IN"><meta charset="utf-8">
<meta name="viewport" content="width=device-width"><title>Receipt ${o.id}</title>
<style>
body{font:16px/1.5 system-ui,sans-serif;color:#17233b;max-width:34rem;margin:2rem auto;padding:0 1rem}
h1{display:inline-block;margin:0;padding:.3rem .9rem;background:#ffc814;border:3px solid;border-radius:6px;print-color-adjust:exact;-webkit-print-color-adjust:exact}
table{width:100%;border-collapse:collapse;margin:1.2rem 0;border-top:2px dashed}
td{padding:.4rem 0;vertical-align:top}td:last-child{text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums}
tr.total td{border-top:2px dashed;font-size:1.3rem;font-weight:700}small{color:#4b5a73}
</style>
<h1>खोया पाया Khoya Paya</h1>
<p><b>Order ${o.id}</b><br>${dateTime(o.placedAt)}<br>${esc(o.paidWith)}</p>
<table>${o.items
    .map((i) =>
      row(
        `${esc(i.name)}<br><small>${esc(i.variant)}, ${i.qty} × ${rupees(i.price)}</small>`,
        rupees(i.price * i.qty),
      ),
    )
    .join('')}</table>
<table>${row('Total MRP', rupees(t.mrp))}${row('Discount on MRP', `−${rupees(t.discount)}`)}${
    o.coupon ? row(`Coupon ${o.coupon}`, `−${rupees(t.couponOff)}`) : ''
  }${row('Delivery fee', t.delivery ? rupees(t.delivery) : 'Free')}
<tr class="total"><td>${paidLabel(o)}</td><td>${rupees(t.payable)}</td></tr></table>
<p><b>Arriving ${longDate(o.deliverOn)}, ${o.deliverBetween}</b><br>${esc(a.name)}, +91 ${spokenPhone(a.phone)}<br>
${esc(`${a.street}, ${a.city}, ${a.state} ${a.pincode}`)}</p>
<p><small>This is a demo order. No money moved and nothing will be delivered.</small></p></html>`
}

export function saveFile(name: string, body: string, type: string) {
  const url = URL.createObjectURL(new Blob([body], { type }))
  const a = Object.assign(document.createElement('a'), { href: url, download: name })
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

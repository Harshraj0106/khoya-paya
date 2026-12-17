import { Button } from '@/components/Button'
import { Icon } from '@/components/icons'
import { receiptHtml, receiptText, saveFile } from '@/lib/receipt'
import { toast } from '@/store/toasts'
import type { Order } from '@/types'

async function share(order: Order) {
  const text = receiptText(order)
  if (navigator.share) {
    try {
      await navigator.share({ title: `Khoya Paya order ${order.id}`, text })
      return
    } catch (e) {
      // Closing the share sheet isn't a failure, so don't fall through to copying.
      if ((e as Error).name === 'AbortError') return
    }
  }
  try {
    await navigator.clipboard.writeText(text)
    toast('Order details copied. Paste them anywhere.')
  } catch {
    toast('Your browser blocked sharing and copying. Download the receipt instead.')
  }
}

export const ReceiptActions = ({ order }: { order: Order }) => (
  <div className="grid gap-3 sm:grid-cols-2 print:hidden">
    <Button
      look="outline"
      onClick={() => saveFile(`khoya-paya-${order.id}.html`, receiptHtml(order), 'text/html')}
    >
      <Icon name="save" /> Download receipt
    </Button>
    <Button look="outline" onClick={() => share(order)}>
      <Icon name="share" /> Share
    </Button>
  </div>
)

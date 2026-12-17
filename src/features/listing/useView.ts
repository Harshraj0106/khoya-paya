import { useSearchParams } from 'react-router-dom'
import type { View } from '@/lib/browse'

/** Filters live in the URL, so a filtered shelf can be shared, refreshed and returned to. */
export function useView() {
  const [params, setParams] = useSearchParams()
  const get = (k: string) => params.get(k) ?? ''
  const view: View = {
    cat: get('cat'),
    price: get('price'),
    sort: get('sort'),
    q: get('q'),
    saved: params.has('saved'),
  }

  const set = (key: keyof View, value: string) =>
    setParams(
      (old) => {
        if (value) old.set(key, value)
        else old.delete(key)
        return old
      },
      { replace: true, preventScrollReset: true },
    )

  const clear = () => setParams({}, { replace: true, preventScrollReset: true })

  return { view, set, clear }
}

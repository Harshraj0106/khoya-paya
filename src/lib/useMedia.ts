import { useSyncExternalStore } from 'react'

export function useMedia(query: string) {
  return useSyncExternalStore(
    (tell) => {
      const m = matchMedia(query)
      m.addEventListener('change', tell)
      return () => m.removeEventListener('change', tell)
    },
    () => matchMedia(query).matches,
  )
}

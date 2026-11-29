import { useSyncExternalStore } from 'react'
import { parseOrderId } from '../utils/route'

function subscribe(notify: () => void) {
  window.addEventListener('hashchange', notify)
  return () => window.removeEventListener('hashchange', notify)
}

export function useOrderRoute(): string | null {
  const hash = useSyncExternalStore(
    subscribe,
    () => window.location.hash,
    () => '',
  )
  return parseOrderId(hash)
}

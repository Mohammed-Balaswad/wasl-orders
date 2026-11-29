import { useEffect, useMemo, useRef, useState } from 'react'
import { Header } from './components/Header'
import { Layout } from './components/Layout'
import { OrderDetailsPage } from './components/OrderDetailsPage'
import { OrdersPanel } from './components/OrdersPanel'
import { Toolbar } from './components/Toolbar'
import { useOrderRoute } from './hooks/useHashRoute'
import { useDebounce } from './hooks/useDebounce'
import { useOrders } from './hooks/useOrders'
import type { EmptyAction } from './utils/emptyContent'
import { parseOrderId } from './utils/route'
import { filterByCustomer } from './utils/search'
import { getSortOption, sortOrders } from './utils/sort'
import type { SortOptionValue } from './utils/sort'
import { countByStatus, filterByStatus } from './utils/status'
import type { StatusFilter } from './utils/status'

const LIST_TITLE = 'طلبات التوصيل | وصّل'

export default function App() {
  const { state, retry } = useOrders()
  const orderId = useOrderRoute()
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState<StatusFilter>('all')
  const [sort, setSort] = useState<SortOptionValue>('date-desc')
  const [lastOpenedId, setLastOpenedId] = useState<string | null>(null)
  if (orderId !== null && orderId !== lastOpenedId) setLastOpenedId(orderId)
  const debouncedQuery = useDebounce(query)
  const searchTerm = query === '' ? '' : debouncedQuery
  const listScroll = useRef(0)
  const previousOrderId = useRef<string | null>(null)

  const orders = state.status === 'success' ? state.orders : null

  const searched = useMemo(
    () => (orders ? filterByCustomer(orders, searchTerm) : null),
    [orders, searchTerm],
  )
  const counts = useMemo(() => (searched ? countByStatus(searched) : null), [searched])
  const visible = useMemo(() => {
    if (!searched) return []
    const { key, direction } = getSortOption(sort)
    return sortOrders(filterByStatus(searched, status), key, direction)
  }, [searched, status, sort])

  useEffect(() => {
    const remember = () => {
      if (parseOrderId(window.location.hash) === null) listScroll.current = window.scrollY
    }
    window.addEventListener('scroll', remember, { passive: true })
    return () => window.removeEventListener('scroll', remember)
  }, [])

  useEffect(() => {
    const previous = previousOrderId.current
    previousOrderId.current = orderId

    if (orderId !== null) {
      document.title = `طلب ${orderId} | وصّل`
      window.scrollTo(0, 0)
      return
    }

    document.title = LIST_TITLE
    if (previous === null) return
    const saved = listScroll.current
    requestAnimationFrame(() => {
      window.scrollTo(0, saved)
      document
        .querySelector<HTMLElement>(`[data-order-link="${CSS.escape(previous)}"]`)
        ?.focus({ preventScroll: true })
    })
  }, [orderId])

  const handleEmptyAction = (action: EmptyAction) => {
    if (action === 'clear-query') setQuery('')
    if (action === 'show-all') setStatus('all')
    if (action === 'reset-all') {
      setQuery('')
      setStatus('all')
    }
    if (action === 'refresh') retry()
  }

  return (
    <Layout header={<Header />} hasDock={orderId === null}>
      {orderId === null ? (
        <>
          <Toolbar
            query={query}
            onQueryChange={setQuery}
            status={status}
            onStatusChange={setStatus}
            counts={counts}
          />
          <OrdersPanel
            state={state}
            orders={visible}
            query={searchTerm}
            status={status}
            sort={sort}
            lastOpenedId={lastOpenedId}
            onSortChange={setSort}
            onEmptyAction={handleEmptyAction}
            onRetry={retry}
          />
        </>
      ) : (
        <OrderDetailsPage state={state} orderId={orderId} onRetry={retry} />
      )}
    </Layout>
  )
}

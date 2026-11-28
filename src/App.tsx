import { useMemo, useState } from 'react'
import { Header } from './components/Header'
import { Layout } from './components/Layout'
import { OrdersPanel } from './components/OrdersPanel'
import { Toolbar } from './components/Toolbar'
import { useDebounce } from './hooks/useDebounce'
import { useOrders } from './hooks/useOrders'
import type { EmptyAction } from './utils/emptyContent'
import { filterByCustomer } from './utils/search'
import { getSortOption, sortOrders } from './utils/sort'
import type { SortOptionValue } from './utils/sort'
import { countByStatus, filterByStatus } from './utils/status'
import type { StatusFilter } from './utils/status'

export default function App() {
  const { state, retry } = useOrders()
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState<StatusFilter>('all')
  const [sort, setSort] = useState<SortOptionValue>('date-desc')
  const debouncedQuery = useDebounce(query)
  const searchTerm = query === '' ? '' : debouncedQuery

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
    <Layout header={<Header />}>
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
        onSortChange={setSort}
        onEmptyAction={handleEmptyAction}
        onRetry={retry}
      />
    </Layout>
  )
}

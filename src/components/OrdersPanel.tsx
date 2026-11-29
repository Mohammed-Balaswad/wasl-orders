import { useLoadingPhase } from '../hooks/useLoadingPhase'
import { useMediaQuery, WIDE_QUERY } from '../hooks/useMediaQuery'
import type { OrdersState } from '../hooks/useOrders'
import type { Order } from '../types/order'
import { getEmptyContent } from '../utils/emptyContent'
import type { EmptyAction } from '../utils/emptyContent'
import type { SortOptionValue } from '../utils/sort'
import type { StatusFilter } from '../utils/status'
import { EmptyState } from './EmptyState'
import { ErrorState } from './ErrorState'
import { OrdersList } from './OrdersList'
import { OrdersSkeleton } from './OrdersSkeleton'
import { OrdersTable } from './OrdersTable'
import { PanelBar } from './PanelBar'
import './OrdersPanel.css'

interface OrdersPanelProps {
  state: OrdersState
  orders: Order[]
  query: string
  status: StatusFilter
  sort: SortOptionValue
  lastOpenedId: string | null
  onSortChange: (value: SortOptionValue) => void
  onEmptyAction: (action: EmptyAction) => void
  onRetry: () => void
}

export function OrdersPanel({
  state,
  orders,
  query,
  status,
  sort,
  lastOpenedId,
  onSortChange,
  onEmptyAction,
  onRetry,
}: OrdersPanelProps) {
  const loading = state.status === 'loading'
  const phase = useLoadingPhase(loading)
  const wide = useMediaQuery(WIDE_QUERY)

  return (
    <section className="panel" aria-label="الطلبات" aria-busy={loading}>
      {loading && phase !== 'quiet' && (
        <p className="panel__loading" role="status">
          جاري تحميل الطلبات…
        </p>
      )}
      {loading && phase === 'skeleton' && <OrdersSkeleton />}
      {state.status === 'error' && (
        <ErrorState message={state.message} onRetry={onRetry} />
      )}
      {state.status === 'success' && (
        <PanelBar
          visibleCount={orders.length}
          totalCount={state.orders.length}
          sort={sort}
          onSortChange={onSortChange}
        />
      )}
      {state.status === 'success' && orders.length === 0 && (
        <EmptyState
          content={getEmptyContent(query, status)}
          onAction={() => onEmptyAction(getEmptyContent(query, status).action)}
        />
      )}
      {state.status === 'success' && orders.length > 0 && (
        wide ? (
          <OrdersTable orders={orders} lastOpenedId={lastOpenedId} />
        ) : (
          <OrdersList orders={orders} lastOpenedId={lastOpenedId} />
        )
      )}
    </section>
  )
}

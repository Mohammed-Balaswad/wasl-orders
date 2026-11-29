import { useLoadingPhase } from '../hooks/useLoadingPhase'
import type { OrdersState } from '../hooks/useOrders'
import { LIST_HREF } from '../utils/route'
import { ErrorState } from './ErrorState'
import { OrderDetails } from './OrderDetails'
import './OrderDetailsPage.css'
import './StateMessage.css'

interface OrderDetailsPageProps {
  state: OrdersState
  orderId: string
  onRetry: () => void
}

export function OrderDetailsPage({ state, orderId, onRetry }: OrderDetailsPageProps) {
  const loading = state.status === 'loading'
  const phase = useLoadingPhase(loading)
  const order =
    state.status === 'success' ? state.orders.find((item) => item.id === orderId) : undefined

  return (
    <div className="details-page">
      <a className="back-link" href={LIST_HREF}>
        <svg
          viewBox="0 0 24 24"
          width="16"
          height="16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M5 12h14m-6-6 6 6-6 6" />
        </svg>
        العودة إلى الطلبات
      </a>

      {loading && phase !== 'quiet' && (
        <p className="details-page__loading" role="status">
          جاري تحميل الطلب…
        </p>
      )}
      {state.status === 'error' && (
        <div className="details-page__frame">
          <ErrorState message={state.message} onRetry={onRetry} />
        </div>
      )}
      {state.status === 'success' && !order && (
        <div className="details-page__frame">
          <div className="state-message">
            <h2 className="state-message__title">الطلب غير موجود</h2>
            <p className="state-message__text">
              ربما كُتب الرابط بشكل خاطئ، أو لم يعد هذا الطلب متاحًا.
            </p>
            <div className="state-message__actions">
              <a className="button" href={LIST_HREF}>
                العودة إلى الطلبات
              </a>
            </div>
          </div>
        </div>
      )}
      {order && <OrderDetails order={order} />}
    </div>
  )
}

import type { Order } from '../types/order'
import { formatAmount, formatDateCompact } from '../utils/format'
import { orderHref } from '../utils/route'
import { StatusBadge } from './StatusBadge'
import './OrdersList.css'

interface OrdersListProps {
  orders: Order[]
  lastOpenedId: string | null
}

export function OrdersList({ orders, lastOpenedId }: OrdersListProps) {
  return (
    <ul className="orders-list" aria-label="قائمة الطلبات">
      {orders.map((order) => (
        <li key={order.id} className="orders-list__item">
          <span className="orders-list__customer">
            <a
              className={
                order.id === lastOpenedId
                  ? 'orders-list__link is-last-opened'
                  : 'orders-list__link'
              }
              href={orderHref(order.id)}
              data-order-link={order.id}
            >
              {order.customer}
              {order.id === lastOpenedId && (
                <span className="visually-hidden"> (آخر طلب فتحته)</span>
              )}
            </a>
          </span>
          <span className="orders-list__amount">{formatAmount(order.total)}</span>
          <span className="orders-list__meta">
            <span className="order-id" dir="ltr">{order.id}</span>
            <time dateTime={order.created_at}>{formatDateCompact(order.created_at)}</time>
          </span>
          <StatusBadge status={order.status} />
          <span className="orders-list__chevron" aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m15 6-6 6 6 6" />
            </svg>
          </span>
        </li>
      ))}
    </ul>
  )
}

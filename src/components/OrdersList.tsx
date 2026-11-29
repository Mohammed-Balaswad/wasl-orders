import type { Order } from '../types/order'
import { formatAmount, formatDateCompact } from '../utils/format'
import { StatusBadge } from './StatusBadge'
import './OrdersList.css'

interface OrdersListProps {
  orders: Order[]
}

export function OrdersList({ orders }: OrdersListProps) {
  return (
    <ul className="orders-list" aria-label="قائمة الطلبات">
      {orders.map((order) => (
        <li key={order.id} className="orders-list__item">
          <span className="orders-list__customer">{order.customer}</span>
          <span className="orders-list__amount">{formatAmount(order.total)}</span>
          <span className="orders-list__meta">
            <span className="order-id" dir="ltr">{order.id}</span>
            <time dateTime={order.created_at}>{formatDateCompact(order.created_at)}</time>
          </span>
          <StatusBadge status={order.status} />
        </li>
      ))}
    </ul>
  )
}

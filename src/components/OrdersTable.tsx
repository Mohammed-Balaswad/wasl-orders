import type { Order } from '../types/order'
import { formatAmount, formatDate } from '../utils/format'
import { orderHref } from '../utils/route'
import { StatusBadge } from './StatusBadge'
import './OrdersTable.css'

interface OrdersTableProps {
  orders: Order[]
  lastOpenedId: string | null
}

export function OrdersTable({ orders, lastOpenedId }: OrdersTableProps) {
  return (
    <table className="orders-table">
      <caption className="visually-hidden">قائمة الطلبات</caption>
      <thead>
        <tr>
          <th scope="col" className="orders-table__id">رقم الطلب</th>
          <th scope="col">الزبون</th>
          <th scope="col" className="orders-table__amount">المبلغ</th>
          <th scope="col" className="orders-table__date">التاريخ</th>
          <th scope="col" className="orders-table__status">الحالة</th>
        </tr>
      </thead>
      <tbody>
        {orders.map((order) => (
          <tr key={order.id}>
            <td className="orders-table__secondary">
              <span className="order-id" dir="ltr">{order.id}</span>
            </td>
            <td className="orders-table__customer">
              <a
                className={
                  order.id === lastOpenedId
                    ? 'orders-table__link is-last-opened'
                    : 'orders-table__link'
                }
                href={orderHref(order.id)}
                data-order-link={order.id}
              >
                {order.customer}
                {order.id === lastOpenedId && (
                  <span className="visually-hidden"> (آخر طلب فتحته)</span>
                )}
              </a>
            </td>
            <td className="orders-table__amount">{formatAmount(order.total)}</td>
            <td className="orders-table__secondary">
              <time dateTime={order.created_at}>{formatDate(order.created_at)}</time>
            </td>
            <td>
              <StatusBadge status={order.status} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

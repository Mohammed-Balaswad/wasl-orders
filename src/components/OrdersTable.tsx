import type { Order } from '../types/order'
import { formatAmount, formatDate } from '../utils/format'
import { StatusBadge } from './StatusBadge'
import './OrdersTable.css'

interface OrdersTableProps {
  orders: Order[]
}

export function OrdersTable({ orders }: OrdersTableProps) {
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
            <td className="orders-table__customer">{order.customer}</td>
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

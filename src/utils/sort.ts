import type { Order, SortDirection, SortKey } from '../types/order'

export function sortOrders(
  orders: Order[],
  key: SortKey,
  direction: SortDirection,
): Order[] {
  const sign = direction === 'asc' ? 1 : -1
  const value = (o: Order) => (key === 'date' ? Date.parse(o.created_at) : o.total)

  return [...orders].sort((a, b) => (value(a) - value(b)) * sign)
}

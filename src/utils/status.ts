import type { Order, OrderStatus } from '../types/order'

export type StatusFilter = 'all' | OrderStatus

export const STATUS_FILTERS: readonly { value: StatusFilter; label: string }[] = [
  { value: 'all', label: 'الكل' },
  { value: 'new', label: 'جديد' },
  { value: 'on_the_way', label: 'في الطريق' },
  { value: 'delivered', label: 'تم التوصيل' },
]

export function filterByStatus(orders: Order[], status: StatusFilter): Order[] {
  return status === 'all' ? orders : orders.filter((o) => o.status === status)
}

export function countByStatus(orders: Order[]): Record<StatusFilter, number> {
  const counts: Record<StatusFilter, number> = {
    all: orders.length,
    new: 0,
    on_the_way: 0,
    delivered: 0,
  }
  for (const order of orders) counts[order.status] += 1
  return counts
}

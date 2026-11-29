import type { OrderItem } from '../types/order'

export function lineTotal(item: OrderItem): number {
  return item.qty * item.price
}

export function itemsSubtotal(items: OrderItem[]): number {
  return items.reduce((sum, item) => sum + lineTotal(item), 0)
}

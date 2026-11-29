import { describe, expect, it } from 'vitest'
import rawOrders from '../../public/data/orders.json?raw'
import type { Order } from '../types/order'
import { itemsSubtotal, lineTotal } from './orderTotals'

describe('orderTotals', () => {
  it('إجمالي السطر = الكمية × السعر', () => {
    expect(lineTotal({ name: 'شاهي', qty: 2, price: 3100 })).toBe(6200)
  })
  it('المجموع الفرعي يجمع كل الأسطر، والفارغ صفر', () => {
    const items = [
      { name: 'أ', qty: 1, price: 4200 },
      { name: 'ب', qty: 3, price: 3600 },
    ]
    expect(itemsSubtotal(items)).toBe(15000)
    expect(itemsSubtotal([])).toBe(0)
  })
  it('في بيانات الملف الحقيقي: المجموع الفرعي + رسوم التوصيل = الإجمالي لكل الطلبات', () => {
    const { orders } = JSON.parse(rawOrders) as { orders: Order[] }
    expect(orders.length).toBeGreaterThan(0)
    for (const order of orders) {
      expect(itemsSubtotal(order.items) + order.delivery_fee).toBe(order.total)
    }
  })
})

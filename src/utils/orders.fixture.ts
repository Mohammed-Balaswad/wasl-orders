import type { Order } from '../types/order'

export function makeOrder(overrides: Partial<Order> = {}): Order {
  return {
    id: 'W-1',
    customer: 'محمد الحميري',
    phone: '+967771000000',
    total: 10000,
    currency: 'YER',
    delivery_fee: 1500,
    created_at: '2026-11-01T08:00:00+03:00',
    status: 'new',
    status_ar: 'جديد',
    address: 'صنعاء، حدة',
    items: [],
    timeline: [],
    ...overrides,
  }
}

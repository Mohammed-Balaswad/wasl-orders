import { describe, expect, it } from 'vitest'
import { countByStatus, filterByStatus, STATUS_FILTERS } from './status'
import { makeOrder } from './orders.fixture'

const orders = [
  makeOrder({ id: '1', status: 'new' }),
  makeOrder({ id: '2', status: 'on_the_way' }),
  makeOrder({ id: '3', status: 'new' }),
  makeOrder({ id: '4', status: 'delivered' }),
]

describe('filterByStatus', () => {
  it('الكل يرجع كل الطلبات', () => {
    expect(filterByStatus(orders, 'all')).toHaveLength(4)
  })
  it('يرجع الطلبات بالحالة المطلوبة فقط', () => {
    expect(filterByStatus(orders, 'new').map((o) => o.id)).toEqual(['1', '3'])
    expect(filterByStatus(orders, 'delivered').map((o) => o.id)).toEqual(['4'])
  })
  it('يرجع مصفوفة فارغة عند عدم وجود طلبات بالحالة', () => {
    expect(filterByStatus([orders[0]], 'delivered')).toEqual([])
  })
})

describe('countByStatus', () => {
  it('يحسب كل حالة والمجموع', () => {
    expect(countByStatus(orders)).toEqual({ all: 4, new: 2, on_the_way: 1, delivered: 1 })
  })
  it('القائمة الفارغة تعطي أصفارًا', () => {
    expect(countByStatus([])).toEqual({ all: 0, new: 0, on_the_way: 0, delivered: 0 })
  })
})

describe('STATUS_FILTERS', () => {
  it('أول خيار هو الكل وفيه كل الحالات الثلاث', () => {
    expect(STATUS_FILTERS.map((f) => f.value)).toEqual(['all', 'new', 'on_the_way', 'delivered'])
  })
})

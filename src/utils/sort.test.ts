import { describe, expect, it } from 'vitest'
import { getSortOption, SORT_OPTIONS, sortOrders } from './sort'
import type { SortOptionValue } from './sort'
import { makeOrder } from './orders.fixture'

const a = makeOrder({ id: 'a', total: 300, created_at: '2026-11-03T08:00:00+03:00' })
const b = makeOrder({ id: 'b', total: 100, created_at: '2026-11-01T08:00:00+03:00' })
const c = makeOrder({ id: 'c', total: 200, created_at: '2026-11-02T08:00:00+03:00' })
const ids = (list: { id: string }[]) => list.map((o) => o.id)

describe('sortOrders', () => {
  it('حسب التاريخ تنازليًا (الأحدث أولًا)', () => {
    expect(ids(sortOrders([a, b, c], 'date', 'desc'))).toEqual(['a', 'c', 'b'])
  })
  it('حسب التاريخ تصاعديًا', () => {
    expect(ids(sortOrders([a, b, c], 'date', 'asc'))).toEqual(['b', 'c', 'a'])
  })
  it('حسب المبلغ في الاتجاهين', () => {
    expect(ids(sortOrders([a, b, c], 'amount', 'asc'))).toEqual(['b', 'c', 'a'])
    expect(ids(sortOrders([a, b, c], 'amount', 'desc'))).toEqual(['a', 'c', 'b'])
  })
  it('لا يعدّل المصفوفة الأصلية', () => {
    const input = [a, b, c]
    sortOrders(input, 'amount', 'asc')
    expect(ids(input)).toEqual(['a', 'b', 'c'])
  })
  it('المبالغ المتساوية تحافظ على ترتيبها الأصلي', () => {
    const x = makeOrder({ id: 'x', total: 100 })
    const y = makeOrder({ id: 'y', total: 100 })
    expect(ids(sortOrders([x, y], 'amount', 'asc'))).toEqual(['x', 'y'])
    expect(ids(sortOrders([x, y], 'amount', 'desc'))).toEqual(['x', 'y'])
  })
  it('يقارن التواريخ كلحظات زمنية لا كنصوص (اختلاف المنطقة الزمنية)', () => {

    const early = makeOrder({ id: 'early', created_at: '2026-11-01T10:00:00+03:00' })
    const late = makeOrder({ id: 'late', created_at: '2026-11-01T09:00:00+00:00' })
    expect(ids(sortOrders([late, early], 'date', 'asc'))).toEqual(['early', 'late'])
  })
  it('مصفوفة فارغة', () => {
    expect(sortOrders([], 'date', 'asc')).toEqual([])
  })
})

describe('SORT_OPTIONS', () => {
  it('الخيار الأول هو الأحدث أولًا (الترتيب الافتراضي)', () => {
    expect(SORT_OPTIONS[0]).toMatchObject({ key: 'date', direction: 'desc' })
  })
  it('كل قيمة تعيد خيارها، والقيمة المجهولة ترجع للافتراضي', () => {
    for (const option of SORT_OPTIONS) {
      expect(getSortOption(option.value).value).toBe(option.value)
    }
    expect(getSortOption('nope' as SortOptionValue).value).toBe('date-desc')
  })
})

import { describe, expect, it } from 'vitest'
import { filterByCustomer, normalizeArabic } from './search'
import { makeOrder } from './orders.fixture'

describe('normalizeArabic', () => {
  it('يوحد أشكال الألف', () => {
    expect(normalizeArabic('أحمد')).toBe(normalizeArabic('احمد'))
    expect(normalizeArabic('إبراهيم')).toBe(normalizeArabic('ابراهيم'))
  })
  it('يوحد التاء المربوطة والهاء', () => {
    expect(normalizeArabic('فاطمة')).toBe(normalizeArabic('فاطمه'))
  })
  it('يوحد الألف المقصورة والياء', () => {
    expect(normalizeArabic('مصطفى')).toBe(normalizeArabic('مصطفي'))
  })
  it('يزيل التشكيل والتطويل', () => {
    expect(normalizeArabic('مُحَمَّد')).toBe('محمد')
    expect(normalizeArabic('محـــمد')).toBe('محمد')
  })
  it('ينظف المسافات الزائدة', () => {
    expect(normalizeArabic('  محمد    الحميري ')).toBe('محمد الحميري')
  })
})

describe('filterByCustomer', () => {
  const orders = [
    makeOrder({ id: '1', customer: 'أحمد المقطري' }),
    makeOrder({ id: '2', customer: 'فاطمة العريقي' }),
    makeOrder({ id: '3', customer: 'محمد الحميري' }),
  ]
  it('البحث الفارغ يرجع كل الطلبات', () => {
    expect(filterByCustomer(orders, '')).toHaveLength(3)
    expect(filterByCustomer(orders, '   ')).toHaveLength(3)
  })
  it('يجد "احمد" رغم أن الاسم "أحمد"', () => {
    expect(filterByCustomer(orders, 'احمد').map((o) => o.id)).toEqual(['1'])
  })
  it('يجد "فاطمه" رغم أن الاسم "فاطمة"', () => {
    expect(filterByCustomer(orders, 'فاطمه').map((o) => o.id)).toEqual(['2'])
  })
  it('يبحث في جزء من الاسم', () => {
    expect(filterByCustomer(orders, 'حميري').map((o) => o.id)).toEqual(['3'])
  })
  it('يرجع مصفوفة فارغة عند عدم وجود نتيجة', () => {
    expect(filterByCustomer(orders, 'زززز')).toEqual([])
  })
})

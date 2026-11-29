import { describe, expect, it } from 'vitest'
import { orderHref, parseOrderId, telHref } from './route'

describe('parseOrderId', () => {
  it('يقرأ رقم الطلب من الرابط', () => {
    expect(parseOrderId('#/orders/W-1061')).toBe('W-1061')
  })
  it('القائمة والروابط الفارغة ترجع null', () => {
    expect(parseOrderId('#/')).toBeNull()
    expect(parseOrderId('')).toBeNull()
    expect(parseOrderId('#/orders/')).toBeNull()
  })
  it('يرفض المسارات الزائدة والأجزاء غير المعروفة', () => {
    expect(parseOrderId('#/orders/W-1/extra')).toBeNull()
    expect(parseOrderId('#/other/W-1')).toBeNull()
  })
  it('يفك ترميز الرقم ويتجاهل الترميز التالف', () => {
    expect(parseOrderId('#/orders/W%201')).toBe('W 1')
    expect(parseOrderId('#/orders/%E0%A4%A')).toBeNull()
  })
})

describe('orderHref', () => {
  it('يبني رابطًا يعود بنفس الرقم', () => {
    expect(parseOrderId(orderHref('W-1061'))).toBe('W-1061')
    expect(parseOrderId(orderHref('رقم 1/2'))).toBe('رقم 1/2')
  })
})

describe('telHref', () => {
  it('يبقي الأرقام وعلامة + فقط', () => {
    expect(telHref('+967 771-086 331')).toBe('tel:+967771086331')
    expect(telHref('javascript:alert(1)')).toBe('tel:1')
  })
})

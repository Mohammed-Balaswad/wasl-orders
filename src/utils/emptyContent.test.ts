import { describe, expect, it } from 'vitest'
import { getEmptyContent } from './emptyContent'

describe('getEmptyContent', () => {
  it('بحث بلا نتيجة: يذكر النص ويقدم زر مسح البحث', () => {
    const content = getEmptyContent('زززز', 'all')
    expect(content.title).toContain('زززز')
    expect(content.action).toBe('clear-query')
  })
  it('حالة بلا طلبات: يذكر الحالة ويقدم عرض الكل', () => {
    const content = getEmptyContent('', 'delivered')
    expect(content.title).toContain('تم التوصيل')
    expect(content.action).toBe('show-all')
  })
  it('بحث مع حالة: يقدم إعادة ضبط الاثنين', () => {
    const content = getEmptyContent('احمد', 'new')
    expect(content.title).toContain('احمد')
    expect(content.title).toContain('جديد')
    expect(content.action).toBe('reset-all')
  })
  it('بدون بحث أو حالة: لا طريق مسدود، فيه زر تحديث', () => {
    expect(getEmptyContent('', 'all').action).toBe('refresh')
  })
  it('يتجاهل المسافات حول نص البحث', () => {
    expect(getEmptyContent('   ', 'all').action).toBe('refresh')
  })
})

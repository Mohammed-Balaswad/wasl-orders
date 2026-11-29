import { describe, expect, it } from 'vitest'
import { formatAmount, formatDate, formatDateCompact, formatDateTime } from './format'

describe('formatAmount', () => {
  it('يضيف فواصل الآلاف والعملة بأرقام لاتينية', () => {
    expect(formatAmount(36000)).toBe('36,000 ر.ي')
    expect(formatAmount(113300)).toBe('113,300 ر.ي')
  })
  it('الصفر والأرقام الصغيرة', () => {
    expect(formatAmount(0)).toBe('0 ر.ي')
    expect(formatAmount(950)).toBe('950 ر.ي')
  })
})

describe('formatDate', () => {
  it('يعرض اليوم والشهر العربي والسنة', () => {
    const out = formatDate('2026-11-01T08:00:00+03:00')
    expect(out).toContain('1')
    expect(out).toContain('نوفمبر')
    expect(out).toContain('2026')
  })
  it('يعرض اليوم بتوقيت اليمن حتى لو كانت الحدود عند منتصف الليل', () => {

    expect(formatDate('2026-11-02T00:30:00+03:00')).toContain('2')
    expect(formatDate('2026-11-02T00:30:00+03:00')).not.toMatch(/(^|\D)1(\D|$)/)
  })
  it('تاريخ غير صالح يرجع شرطة بدل انهيار الصفحة', () => {
    expect(formatDate('not-a-date')).toBe('—')
  })
})

describe('formatDateCompact', () => {
  const iso = '2026-11-01T08:00:00+03:00'
  it('يحذف السنة إذا كان التاريخ في السنة الحالية', () => {
    const out = formatDateCompact(iso, Date.parse('2026-11-29T10:00:00+03:00'))
    expect(out).toContain('نوفمبر')
    expect(out).not.toContain('2026')
  })
  it('يذكر السنة إذا كان التاريخ في سنة سابقة', () => {
    expect(formatDateCompact(iso, Date.parse('2027-01-05T10:00:00+03:00'))).toContain('2026')
  })
  it('تاريخ غير صالح يرجع شرطة', () => {
    expect(formatDateCompact('nope')).toBe('—')
  })
})

describe('formatDateTime', () => {
  it('يعرض التاريخ والوقت بتوقيت اليمن', () => {
    const out = formatDateTime('2026-11-22T17:27:00+03:00')
    expect(out).toContain('22')
    expect(out).toContain('نوفمبر')
    expect(out).toContain('2026')
    expect(out).toContain('5:27')
  })
  it('يستخدم توقيت اليمن مهما كان توقيت التخزين', () => {
    expect(formatDateTime('2026-11-22T14:27:00+00:00')).toContain('5:27')
  })
  it('قيمة غير صالحة ترجع شرطة', () => {
    expect(formatDateTime('nope')).toBe('—')
  })
})

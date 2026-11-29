import { afterEach, describe, expect, it, vi } from 'vitest'
import { fetchOrders, OrdersError } from './orders'
import { makeOrder } from '../utils/orders.fixture'
import rawOrders from '../../public/data/orders.json?raw'

const mockFetch = (impl: () => Promise<Partial<Response>>) =>
  vi.stubGlobal('fetch', vi.fn(impl))
const jsonResponse = (body: unknown, ok = true, status = 200) => () =>
  Promise.resolve({ ok, status, json: () => Promise.resolve(body) })

afterEach(() => {
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

describe('fetchOrders', () => {
  it('يقرأ data.orders من الشكل { note, orders }', async () => {
    mockFetch(jsonResponse({ note: 'x', orders: [makeOrder({ id: 'A' })] }))
    const orders = await fetchOrders()
    expect(orders.map((o) => o.id)).toEqual(['A'])
  })

  it('يرفض رد http فاشل بخطأ من نوع http', async () => {
    mockFetch(jsonResponse({}, false, 404))
    await expect(fetchOrders()).rejects.toMatchObject({ kind: 'http' })
  })

  it('لا يعرض رمز http للمستخدم', async () => {
    mockFetch(jsonResponse({}, false, 404))
    const error = await fetchOrders().catch((e: unknown) => e)
    expect(error).toBeInstanceOf(OrdersError)
    expect((error as OrdersError).message).not.toMatch(/404/)
  })

  it('يحول فشل الشبكة إلى خطأ network', async () => {
    mockFetch(() => Promise.reject(new TypeError('Failed to fetch')))
    await expect(fetchOrders()).rejects.toMatchObject({ kind: 'network' })
  })

  it('يرفض JSON تالفًا بخطأ parse', async () => {
    mockFetch(() =>
      Promise.resolve({ ok: true, status: 200, json: () => Promise.reject(new SyntaxError('bad')) }),
    )
    await expect(fetchOrders()).rejects.toMatchObject({ kind: 'parse' })
  })

  it('يرفض مصفوفة مباشرة (الشكل غير المتوقع)', async () => {
    mockFetch(jsonResponse([makeOrder()]))
    await expect(fetchOrders()).rejects.toBeInstanceOf(OrdersError)
    await expect(fetchOrders()).rejects.toMatchObject({ kind: 'shape' })
  })

  it('يتجاوز السجل التالف ويبقي الصالح', async () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {})
    mockFetch(
      jsonResponse({
        orders: [makeOrder({ id: 'ok' }), { id: 'broken', customer: 5 }, null],
      }),
    )
    const orders = await fetchOrders()
    expect(orders.map((o) => o.id)).toEqual(['ok'])
  })

  it('يتجاوز الطلب الذي فيه عنصر أو مرحلة تالفة', async () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {})
    mockFetch(
      jsonResponse({
        orders: [
          makeOrder({ id: 'ok' }),
          { ...makeOrder({ id: 'bad-item' }), items: [{ name: 'x', qty: 'two', price: 1 }] },
          { ...makeOrder({ id: 'bad-step' }), timeline: [{ step: 'x', at: 'not-a-date' }] },
        ],
      }),
    )
    const orders = await fetchOrders()
    expect(orders.map((o) => o.id)).toEqual(['ok'])
  })

  it('يرفض الحالة غير المعروفة', async () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {})
    mockFetch(jsonResponse({ orders: [{ ...makeOrder(), status: 'lost' }] }))
    await expect(fetchOrders()).rejects.toMatchObject({ kind: 'shape' })
  })

  it('القائمة الفارغة صالحة وترجع []', async () => {
    mockFetch(jsonResponse({ orders: [] }))
    expect(await fetchOrders()).toEqual([])
  })

  it('الملف الحقيقي كله يجتاز التحقق (22 طلب)', async () => {
    const real = JSON.parse(rawOrders)
    mockFetch(jsonResponse(real))
    expect(await fetchOrders()).toHaveLength(22)
  })
})

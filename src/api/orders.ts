import type { Order, OrderStatus } from '../types/order'

const ORDERS_URL = '/data/orders.json'
const STATUSES: readonly OrderStatus[] = ['new', 'on_the_way', 'delivered']

export type OrdersErrorKind = 'network' | 'http' | 'parse' | 'shape'

export class OrdersError extends Error {
  readonly kind: OrdersErrorKind

  constructor(kind: OrdersErrorKind, message: string) {
    super(message)
    this.name = 'OrdersError'
    this.kind = kind
  }
}

const isRecord = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v)

const isFiniteNumber = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v)

const isDateString = (v: unknown): v is string =>
  typeof v === 'string' && !Number.isNaN(Date.parse(v))

const isItem = (v: unknown): boolean =>
  isRecord(v) && typeof v.name === 'string' && isFiniteNumber(v.qty) && isFiniteNumber(v.price)

const isStep = (v: unknown): boolean =>
  isRecord(v) && typeof v.step === 'string' && isDateString(v.at)

export function isOrder(v: unknown): v is Order {
  if (!isRecord(v)) return false
  return (
    typeof v.id === 'string' &&
    typeof v.customer === 'string' &&
    isFiniteNumber(v.total) &&
    isFiniteNumber(v.delivery_fee) &&
    typeof v.phone === 'string' &&
    typeof v.address === 'string' &&
    isDateString(v.created_at) &&
    typeof v.status === 'string' &&
    (STATUSES as readonly string[]).includes(v.status) &&
    typeof v.status_ar === 'string' &&
    Array.isArray(v.items) &&
    v.items.every(isItem) &&
    Array.isArray(v.timeline) &&
    v.timeline.every(isStep)
  )
}

async function applyDevSimulation(signal?: AbortSignal): Promise<void> {
  if (!import.meta.env.DEV || typeof window === 'undefined') return
  const params = new URLSearchParams(window.location.search)
  const delay = Number(params.get('delay'))
  if (delay > 0) {
    await new Promise<void>((resolve, reject) => {
      const timer = setTimeout(resolve, delay)
      signal?.addEventListener('abort', () => {
        clearTimeout(timer)
        reject(new DOMException('Aborted', 'AbortError'))
      })
    })
  }
  if (params.get('error') === '1') {
    throw new OrdersError('network', 'فشل محاكى للتجربة. أعد المحاولة.')
  }
}

export async function fetchOrders(signal?: AbortSignal): Promise<Order[]> {
  await applyDevSimulation(signal)

  let response: Response
  try {
    response = await fetch(ORDERS_URL, { signal })
  } catch (e) {
    if (e instanceof DOMException && e.name === 'AbortError') throw e
    throw new OrdersError('network', 'تعذر الاتصال بالخادم. تأكد من الإنترنت ثم أعد المحاولة.')
  }

  if (!response.ok) {
    throw new OrdersError('http', 'الخادم لم يرسل بيانات الطلبات. أعد المحاولة بعد قليل.')
  }

  let data: unknown
  try {
    data = await response.json()
  } catch {
    throw new OrdersError('parse', 'وصلت بيانات غير مقروءة. أعد المحاولة.')
  }

  if (!isRecord(data) || !Array.isArray(data.orders)) {
    throw new OrdersError('shape', 'وصلت البيانات بشكل غير متوقع. أعد المحاولة.')
  }

  const orders = data.orders.filter(isOrder)
  const skipped = data.orders.length - orders.length
  if (skipped > 0) console.warn(`تم تجاوز ${skipped} طلب(ات) ببيانات غير صالحة`)
  if (data.orders.length > 0 && orders.length === 0) {
    throw new OrdersError('shape', 'وصلت البيانات بشكل غير متوقع. أعد المحاولة.')
  }
  return orders
}

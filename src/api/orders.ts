import type { Order, OrderStatus } from '../types/order'

const ORDERS_URL = '/data/orders.json'
const STATUSES: readonly OrderStatus[] = ['new', 'on_the_way', 'delivered']

export type OrdersErrorKind = 'network' | 'http' | 'parse' | 'shape'

export class OrdersError extends Error {
  readonly kind: OrdersErrorKind
  readonly detail: string

  constructor(kind: OrdersErrorKind, message: string, detail = `${kind} ${ORDERS_URL}`) {
    super(message)
    this.name = 'OrdersError'
    this.kind = kind
    this.detail = detail
  }
}

const isRecord = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v)

export function isOrder(v: unknown): v is Order {
  if (!isRecord(v)) return false
  return (
    typeof v.id === 'string' &&
    typeof v.customer === 'string' &&
    typeof v.total === 'number' &&
    Number.isFinite(v.total) &&
    typeof v.created_at === 'string' &&
    !Number.isNaN(Date.parse(v.created_at)) &&
    typeof v.status === 'string' &&
    (STATUSES as readonly string[]).includes(v.status) &&
    typeof v.status_ar === 'string' &&
    Array.isArray(v.items) &&
    Array.isArray(v.timeline)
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
    throw new OrdersError('network', 'فشل محاكى للتجربة. أعد المحاولة.', 'simulated failure')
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
    throw new OrdersError(
      'http',
      'الخادم لم يرسل بيانات الطلبات. أعد المحاولة بعد قليل.',
      `http ${response.status} ${ORDERS_URL}`,
    )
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

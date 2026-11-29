const ORDER_ROUTE = /^#\/orders\/([^/?#]+)$/

export const LIST_HREF = '#/'

export function parseOrderId(hash: string): string | null {
  const match = ORDER_ROUTE.exec(hash)
  if (!match) return null
  try {
    return decodeURIComponent(match[1])
  } catch {
    return null
  }
}

export function orderHref(id: string): string {
  return `#/orders/${encodeURIComponent(id)}`
}

export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, '')}`
}

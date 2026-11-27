import type { Order } from '../types/order'

export function normalizeArabic(text: string): string {
  return text
    .normalize('NFKC')
    .replace(/[\u064B-\u065F\u0670]/g, '')
    .replace(/\u0640/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase()
}

export function filterByCustomer(orders: Order[], query: string): Order[] {
  const q = normalizeArabic(query)
  if (q === '') return orders
  return orders.filter((o) => normalizeArabic(o.customer).includes(q))
}

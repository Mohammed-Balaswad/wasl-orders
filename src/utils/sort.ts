import type { Order, SortDirection, SortKey } from '../types/order'

export function sortOrders(
  orders: Order[],
  key: SortKey,
  direction: SortDirection,
): Order[] {
  const sign = direction === 'asc' ? 1 : -1
  const value = (o: Order) => (key === 'date' ? Date.parse(o.created_at) : o.total)

  return [...orders].sort((a, b) => (value(a) - value(b)) * sign)
}

export const SORT_OPTIONS = [
  { value: 'date-desc', label: 'الأحدث أولًا', key: 'date', direction: 'desc' },
  { value: 'date-asc', label: 'الأقدم أولًا', key: 'date', direction: 'asc' },
  { value: 'amount-desc', label: 'الأعلى مبلغًا', key: 'amount', direction: 'desc' },
  { value: 'amount-asc', label: 'الأقل مبلغًا', key: 'amount', direction: 'asc' },
] as const satisfies readonly {
  value: string
  label: string
  key: SortKey
  direction: SortDirection
}[]

export type SortOptionValue = (typeof SORT_OPTIONS)[number]['value']

export function getSortOption(value: SortOptionValue) {
  return SORT_OPTIONS.find((option) => option.value === value) ?? SORT_OPTIONS[0]
}

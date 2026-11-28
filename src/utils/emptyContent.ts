import { STATUS_FILTERS } from './status'
import type { StatusFilter } from './status'

export type EmptyAction = 'clear-query' | 'show-all' | 'reset-all' | 'refresh'

export interface EmptyContent {
  title: string
  text: string
  action: EmptyAction
  actionLabel: string
}

export function getEmptyContent(query: string, status: StatusFilter): EmptyContent {
  const term = query.trim()
  const statusLabel = STATUS_FILTERS.find((filter) => filter.value === status)?.label ?? ''
  const hasQuery = term !== ''
  const hasStatus = status !== 'all'

  if (hasQuery && hasStatus) {
    return {
      title: `لا توجد طلبات «${statusLabel}» باسم «${term}»`,
      text: 'جرّب اسمًا آخر، أو أعد ضبط التصفية لعرض كل الطلبات.',
      action: 'reset-all',
      actionLabel: 'أعد ضبط التصفية',
    }
  }
  if (hasQuery) {
    return {
      title: `لا توجد نتائج لـ «${term}»`,
      text: 'جرّب اسمًا آخر، أو امسح البحث لعرض كل الطلبات.',
      action: 'clear-query',
      actionLabel: 'امسح البحث',
    }
  }
  if (hasStatus) {
    return {
      title: `لا توجد طلبات بحالة «${statusLabel}»`,
      text: 'اعرض كل الطلبات لمتابعة بقية الحالات.',
      action: 'show-all',
      actionLabel: 'اعرض كل الطلبات',
    }
  }
  return {
    title: 'لا توجد طلبات بعد',
    text: 'ستظهر الطلبات هنا فور وصولها.',
    action: 'refresh',
    actionLabel: 'حدّث القائمة',
  }
}

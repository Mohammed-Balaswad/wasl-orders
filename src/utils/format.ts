const amountFormatter = new Intl.NumberFormat('ar-u-nu-latn', {
  maximumFractionDigits: 0,
})

const dateFormatter = new Intl.DateTimeFormat('ar-u-nu-latn', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'Asia/Aden',
})

const dateTimeFormatter = new Intl.DateTimeFormat('ar-u-nu-latn', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
  hour12: true,
  timeZone: 'Asia/Aden',
})

const dayMonthFormatter = new Intl.DateTimeFormat('ar-u-nu-latn', {
  day: 'numeric',
  month: 'long',
  timeZone: 'Asia/Aden',
})

const yearFormatter = new Intl.DateTimeFormat('en-US', {
  year: 'numeric',
  timeZone: 'Asia/Aden',
})

export function formatAmount(amount: number): string {
  return `${amountFormatter.format(amount)} ر.ي`
}

export function formatDate(iso: string): string {
  const time = Date.parse(iso)
  return Number.isNaN(time) ? '—' : dateFormatter.format(time)
}

export function formatDateCompact(iso: string, now: number = Date.now()): string {
  const time = Date.parse(iso)
  if (Number.isNaN(time)) return '—'
  const sameYear = yearFormatter.format(time) === yearFormatter.format(now)
  return sameYear ? dayMonthFormatter.format(time) : dateFormatter.format(time)
}

export function formatDateTime(iso: string): string {
  const time = Date.parse(iso)
  return Number.isNaN(time) ? '—' : dateTimeFormatter.format(time)
}

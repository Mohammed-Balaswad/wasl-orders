const amountFormatter = new Intl.NumberFormat('ar-u-nu-latn', {
  maximumFractionDigits: 0,
})

const dateFormatter = new Intl.DateTimeFormat('ar-u-nu-latn', {
  day: 'numeric',
  month: 'long',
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

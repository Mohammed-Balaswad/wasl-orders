import type { OrderStatus } from '../types/order'
import { STATUS_FILTERS } from '../utils/status'
import './StatusBadge.css'

interface StatusBadgeProps {
  status: OrderStatus
}

function StatusIcon({ status }: StatusBadgeProps) {
  return (
    <svg
      className="status-badge__icon"
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {status === 'new' && (
        <>
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="3" fill="currentColor" />
        </>
      )}
      {status === 'on_the_way' && <path d="M20 12H5m6-6-6 6 6 6" />}
      {status === 'delivered' && (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="m8 12 3 3 5-6" />
        </>
      )}
    </svg>
  )
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const label = STATUS_FILTERS.find((filter) => filter.value === status)?.label ?? status
  return (
    <span className={`status-badge status-badge--${status}`}>
      <StatusIcon status={status} />
      {label}
    </span>
  )
}

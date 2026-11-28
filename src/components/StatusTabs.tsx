import type { CSSProperties } from 'react'
import { STATUS_FILTERS } from '../utils/status'
import type { StatusFilter } from '../utils/status'
import './StatusTabs.css'

interface StatusTabsProps {
  value: StatusFilter
  counts: Record<StatusFilter, number> | null
  onChange: (value: StatusFilter) => void
}

export function StatusTabs({ value, counts, onChange }: StatusTabsProps) {
  const index = STATUS_FILTERS.findIndex((filter) => filter.value === value)

  return (
    <div
      className="status-tabs"
      role="radiogroup"
      aria-label="تصفية حسب الحالة"
      style={{ '--i': index } as CSSProperties}
    >
      <span className="status-tabs__thumb" aria-hidden="true" />
      {STATUS_FILTERS.map((filter) => (
        <label key={filter.value} className="status-tabs__option">
          <input
            className="status-tabs__input"
            type="radio"
            name="status"
            value={filter.value}
            checked={filter.value === value}
            onChange={() => onChange(filter.value)}
          />
          <span className="status-tabs__label">{filter.label}</span>
          <span className="status-tabs__count">{counts ? counts[filter.value] : '—'}</span>
        </label>
      ))}
    </div>
  )
}

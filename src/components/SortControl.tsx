import { SORT_OPTIONS } from '../utils/sort'
import type { SortOptionValue } from '../utils/sort'
import './SortControl.css'

interface SortControlProps {
  value: SortOptionValue
  onChange: (value: SortOptionValue) => void
}

export function SortControl({ value, onChange }: SortControlProps) {
  return (
    <div className="sort">
      <label className="sort__label" htmlFor="orders-sort">
        الترتيب
      </label>
      <div className="sort__field">
        <select
          id="orders-sort"
          className="sort__select"
          value={value}
          onChange={(event) => onChange(event.target.value as SortOptionValue)}
        >
          {SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <svg
          className="sort__chevron"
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
          <path d="m6 9 6 6 6-6" />
        </svg>
      </div>
    </div>
  )
}

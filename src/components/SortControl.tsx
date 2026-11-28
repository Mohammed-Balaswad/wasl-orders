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
    </div>
  )
}

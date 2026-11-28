import type { SortOptionValue } from '../utils/sort'
import { SortControl } from './SortControl'
import './PanelBar.css'

interface PanelBarProps {
  visibleCount: number
  totalCount: number
  sort: SortOptionValue
  onSortChange: (value: SortOptionValue) => void
}

export function PanelBar({ visibleCount, totalCount, sort, onSortChange }: PanelBarProps) {
  return (
    <div className="panel-bar">
      <p className="panel-bar__text" role="status">
        {`عرض ${visibleCount} من ${totalCount} طلب`}
      </p>
      <SortControl value={sort} onChange={onSortChange} />
    </div>
  )
}

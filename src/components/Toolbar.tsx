import { SearchBar } from './SearchBar'
import { StatusTabs } from './StatusTabs'
import type { StatusFilter } from '../utils/status'
import './Toolbar.css'

interface ToolbarProps {
  query: string
  onQueryChange: (query: string) => void
  status: StatusFilter
  onStatusChange: (status: StatusFilter) => void
  counts: Record<StatusFilter, number> | null
}

export function Toolbar({ query, onQueryChange, status, onStatusChange, counts }: ToolbarProps) {
  return (
    <div className="toolbar">
      <SearchBar value={query} onChange={onQueryChange} />
      <div className="toolbar__status">
        <StatusTabs value={status} counts={counts} onChange={onStatusChange} />
      </div>
    </div>
  )
}

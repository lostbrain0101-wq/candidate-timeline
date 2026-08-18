import type { Stage } from '../types'
import { STAGES } from '../types'

interface SearchBarProps {
  query: string
  onQueryChange: (q: string) => void
  stageFilter: Stage | 'All'
  onStageFilterChange: (s: Stage | 'All') => void
}

export function SearchBar({
  query,
  onQueryChange,
  stageFilter,
  onStageFilterChange,
}: SearchBarProps) {
  return (
    <div className="search-bar">
      <label className="search-label mono" htmlFor="search-input">
        FILTER
      </label>
      <input
        id="search-input"
        className="search-input"
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
        placeholder="Search by name, role, or email..."
      />
      <select
        className="stage-filter"
        value={stageFilter}
        onChange={(e) =>
          onStageFilterChange(e.target.value as Stage | 'All')
        }
      >
        <option value="All">All stages</option>
        {STAGES.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>
    </div>
  )
}
import { useMemo, useState } from 'react'
import type { Candidate, Stage } from '../types'
import {
  addCandidate as storeAdd,
  addCandidates as storeAddBulk,
  addNote as storeAddNote,
  deleteCandidate as storeDelete,
  loadCandidates,
  moveCandidate as storeMove,
  saveCandidates,
  updateCandidate as storeUpdate,
} from '../store'
import type { BulkRow } from './BulkUpload'
import { TopNav, type View } from './TopNav'
import { HeroStrip } from './HeroStrip'
import { PipelineOverview } from './PipelineOverview'
import { RecentActivity } from './RecentActivity'
import { Board } from './Board'
import { CandidatesTable } from './CandidatesTable'
import { CandidateModal } from './CandidateModal'
import { SearchBar } from './SearchBar'

export function Dashboard() {
  const [candidates, setCandidates] = useState<Candidate[]>(loadCandidates)
  const [view, setView] = useState<View>('overview')
  const [query, setQuery] = useState('')
  const [stageFilter, setStageFilter] = useState<Stage | 'All'>('All')
  const [openId, setOpenId] = useState<string | null>(null)
  const [adding, setAdding] = useState(false)

  function commit(next: Candidate[]) {
    setCandidates(next)
    saveCandidates(next)
  }

  const openCandidate = useMemo(
    () => candidates.find((c) => c.id === openId) ?? null,
    [candidates, openId],
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return candidates.filter((c) => {
      if (stageFilter !== 'All' && c.stage !== stageFilter) return false
      if (!q) return true
      return (
        c.name.toLowerCase().includes(q) ||
        c.role.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q)
      )
    })
  }, [candidates, query, stageFilter])

  return (
    <div className="dashboard">
      <TopNav active={view} onNavigate={setView} />

      <div className="dashboard-body">
        {view === 'overview' && (
          <>
            <HeroStrip candidates={candidates} />
            <div className="analytics-row">
              <PipelineOverview candidates={candidates} />
              <RecentActivity candidates={candidates} />
            </div>
            <div className="pipeline-head">
              <h2 className="panel-title">Pipeline board</h2>
              <button
                type="button"
                className="primary"
                onClick={() => setAdding(true)}
              >
                + Add candidate
              </button>
            </div>
            <SearchBar
              query={query}
              onQueryChange={setQuery}
              stageFilter={stageFilter}
              onStageFilterChange={setStageFilter}
            />
            <Board
              candidates={filtered}
              onOpen={setOpenId}
              onMove={(id, to) => commit(storeMove(candidates, id, to))}
            />
          </>
        )}

        {view === 'pipeline' && (
          <>
            <div className="pipeline-head">
              <h2 className="panel-title">Pipeline board</h2>
              <button
                type="button"
                className="primary"
                onClick={() => setAdding(true)}
              >
                + Add candidate
              </button>
            </div>
            <SearchBar
              query={query}
              onQueryChange={setQuery}
              stageFilter={stageFilter}
              onStageFilterChange={setStageFilter}
            />
            <Board
              candidates={filtered}
              onOpen={setOpenId}
              onMove={(id, to) => commit(storeMove(candidates, id, to))}
            />
          </>
        )}

        {view === 'candidates' && (
          <>
            <div className="pipeline-head">
              <h2 className="panel-title">All candidates</h2>
              <span className="mono panel-tag">
                {filtered.length} RECORD{filtered.length === 1 ? '' : 'S'}
              </span>
            </div>
            <SearchBar
              query={query}
              onQueryChange={setQuery}
              stageFilter={stageFilter}
              onStageFilterChange={setStageFilter}
            />
            <CandidatesTable
              candidates={filtered}
              onOpen={setOpenId}
            />
          </>
        )}
      </div>

      <footer className="footer mono">
        <span>CANDIDATE TIMELINE — INTERNAL SYSTEM</span>
        <span>DATA PERSISTS LOCALLY IN THIS BROWSER</span>
      </footer>

      {openCandidate && (
        <CandidateModal
          candidate={openCandidate}
          onClose={() => setOpenId(null)}
          onSave={(data) => {
            commit(storeUpdate(candidates, openCandidate.id, data))
            setOpenId(null)
          }}
          onDelete={(id) => {
            commit(storeDelete(candidates, id))
            setOpenId(null)
          }}
          onAddNote={(id, text) => {
            commit(storeAddNote(candidates, id, text))
          }}
        />
      )}

      {adding && (
        <CandidateModal
          candidate={null}
          onClose={() => setAdding(false)}
          onSave={(data) => {
            commit(storeAdd(candidates, data))
            setAdding(false)
          }}
          onDelete={() => {}}
          onAddNote={() => {}}
          onBulkAdd={(rows: BulkRow[]) => {
            commit(storeAddBulk(candidates, rows))
            setAdding(false)
          }}
        />
      )}
    </div>
  )
}
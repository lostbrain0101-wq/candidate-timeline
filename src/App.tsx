import { useMemo, useState } from 'react'
import type { Candidate, Stage } from './types'
import {
  addCandidate as storeAdd,
  addNote as storeAddNote,
  deleteCandidate as storeDelete,
  loadCandidates,
  moveCandidate as storeMove,
  saveCandidates,
  updateCandidate as storeUpdate,
} from './store'
import { Board } from './components/Board'
import { CandidateModal } from './components/CandidateModal'
import { SearchBar } from './components/SearchBar'
import './App.css'

function App() {
  const [candidates, setCandidates] = useState<Candidate[]>(loadCandidates)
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
    <div className="app">
      <header className="topbar">
        <div>
          <h1>Candidate Timeline</h1>
          <p>Track candidates from application to hire</p>
        </div>
        <button
          type="button"
          className="primary"
          onClick={() => setAdding(true)}
        >
          + Add candidate
        </button>
      </header>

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
        />
      )}
    </div>
  )
}

export default App
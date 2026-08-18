import type { Candidate, Stage } from '../types'
import { STAGES } from '../types'

interface BoardProps {
  candidates: Candidate[]
  onOpen: (id: string) => void
  onMove: (id: string, to: Stage) => void
}

export function Board({ candidates, onOpen, onMove }: BoardProps) {
  return (
    <div className="board">
      {STAGES.map((stage) => {
        const inColumn = candidates.filter((c) => c.stage === stage)
        const index = STAGES.indexOf(stage)
        return (
          <div className="column" key={stage}>
            <header className="column-header">
              <div className="column-title">
                <span className="mono column-idx">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h2>{stage}</h2>
              </div>
              <span className="count">{inColumn.length}</span>
            </header>
            <div className="column-body">
              {inColumn.length === 0 && (
                <p className="empty">No candidates</p>
              )}
              {inColumn.map((candidate) => (
                <CandidateCard
                  key={candidate.id}
                  candidate={candidate}
                  onOpen={onOpen}
                  onMove={onMove}
                  canBack={index > 0}
                  canForward={index < STAGES.length - 1}
                />
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}

interface CandidateCardProps {
  candidate: Candidate
  onOpen: (id: string) => void
  onMove: (id: string, to: Stage) => void
  canBack: boolean
  canForward: boolean
}

function CandidateCard({
  candidate,
  onOpen,
  onMove,
  canBack,
  canForward,
}: CandidateCardProps) {
  const index = STAGES.indexOf(candidate.stage)
  return (
    <article className="card" onClick={() => onOpen(candidate.id)}>
      <h3>{candidate.name}</h3>
      <p className="role">{candidate.role}</p>
      <p className="email">{candidate.email}</p>
      <footer
        className="card-actions"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          disabled={!canBack}
          onClick={() => onMove(candidate.id, STAGES[index - 1])}
        >
          ←
        </button>
        <span className="notes-count mono">
          {candidate.notes.length} NOTE
          {candidate.notes.length === 1 ? '' : 'S'}
        </span>
        <button
          type="button"
          disabled={!canForward}
          onClick={() => onMove(candidate.id, STAGES[index + 1])}
        >
          →
        </button>
      </footer>
    </article>
  )
}
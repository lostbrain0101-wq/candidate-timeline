import type { Candidate } from '../types'
import { STAGES } from '../types'

interface CandidatesTableProps {
  candidates: Candidate[]
  onOpen: (id: string) => void
}

export function CandidatesTable({ candidates, onOpen }: CandidatesTableProps) {
  if (candidates.length === 0) {
    return <p className="empty">No candidates match the current filters</p>
  }

  return (
    <div className="table-wrap">
      <table className="candidate-table">
        <thead>
          <tr>
            <th className="mono">Index</th>
            <th className="mono">Name</th>
            <th className="mono">Role</th>
            <th className="mono">Email</th>
            <th className="mono">Stage</th>
            <th className="mono">Notes</th>
            <th className="mono">Updated</th>
          </tr>
        </thead>
        <tbody>
          {candidates.map((c, i) => (
            <tr key={c.id} onClick={() => onOpen(c.id)}>
              <td className="mono idx-cell">
                {String(i + 1).padStart(2, '0')}
              </td>
              <td className="name-cell">{c.name}</td>
              <td>{c.role}</td>
              <td className="email-cell">{c.email}</td>
              <td>
                <span className={`stage-badge stage-${stageKey(c.stage)}`}>
                  {c.stage}
                </span>
              </td>
              <td className="mono num-cell">{c.notes.length}</td>
              <td className="mono date-cell">
                {new Date(c.updatedAt).toLocaleDateString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function stageKey(stage: Candidate['stage']): string {
  return String(STAGES.indexOf(stage) + 1).padStart(2, '0')
}
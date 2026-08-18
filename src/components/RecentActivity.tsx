import { useMemo } from 'react'
import type { Candidate } from '../types'

interface RecentActivityProps {
  candidates: Candidate[]
}

export function RecentActivity({ candidates }: RecentActivityProps) {
  const events = useMemo(
    () =>
      candidates
        .flatMap((c) =>
          c.history.map((h) => ({ ...h, candidate: c.name })),
        )
        .sort((a, b) => b.timestamp - a.timestamp)
        .slice(0, 8),
    [candidates],
  )

  return (
    <section className="panel activity">
      <header className="panel-header">
        <h2 className="panel-title">Recent activity</h2>
        <span className="mono panel-tag">LIVE LOG</span>
      </header>
      {events.length === 0 ? (
        <p className="empty">No activity yet</p>
      ) : (
        <ol className="activity-list">
          {events.map((e) => (
            <li key={e.id} className="activity-item">
              <span className={`dot dot-${e.type}`} aria-hidden="true" />
              <div className="activity-body">
                <span className="activity-text">
                  <strong>{e.candidate}</strong>
                  <span className="activity-action">{e.text}</span>
                </span>
                <span className="mono activity-time">
                  {new Date(e.timestamp).toLocaleString()}
                </span>
              </div>
            </li>
          ))}
        </ol>
      )}
    </section>
  )
}
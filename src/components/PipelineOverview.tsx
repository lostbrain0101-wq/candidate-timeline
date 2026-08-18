import type { Candidate } from '../types'
import { STAGES } from '../types'

interface PipelineOverviewProps {
  candidates: Candidate[]
}

export function PipelineOverview({ candidates }: PipelineOverviewProps) {
  const total = candidates.length || 1

  return (
    <section className="panel pipeline">
      <header className="panel-header">
        <h2 className="panel-title">Pipeline distribution</h2>
        <span className="mono panel-tag">BY STAGE</span>
      </header>
      <div className="stage-bars">
        {STAGES.map((stage, i) => {
          const count = candidates.filter((c) => c.stage === stage).length
          const pct = Math.round((count / total) * 100)
          return (
            <div className="stage-row" key={stage}>
              <span className="mono stage-idx">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="stage-name">{stage}</span>
              <div className="stage-track">
                <div
                  className="stage-fill"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <span className="mono stage-pct">{pct}%</span>
              <span className="mono stage-count">{count}</span>
            </div>
          )
        })}
      </div>
    </section>
  )
}
import type { Candidate } from '../types'

interface HeroStripProps {
  candidates: Candidate[]
}

export function HeroStrip({ candidates }: HeroStripProps) {
  const total = candidates.length
  const active = candidates.filter((c) => c.stage !== 'Hired').length
  const interviews = candidates.filter((c) => c.stage === 'Interview').length
  const offers = candidates.filter((c) => c.stage === 'Offer').length
  const hired = candidates.filter((c) => c.stage === 'Hired').length

  return (
    <section className="hero-strip">
      <div className="feature-panel">
        <p className="mono feature-label">TOTAL PIPELINE</p>
        <p className="feature-num">{String(total).padStart(2, '0')}</p>
        <div className="feature-meta">
          <span className="mono">CANDIDATES TRACKED</span>
          <span className="mono">OFFERS EXTENDED — {offers}</span>
        </div>
      </div>

      <div className="kpi">
        <p className="mono kpi-label">01 / ACTIVE</p>
        <p className="kpi-num">{active}</p>
        <p className="mono kpi-meta">IN PIPELINE</p>
      </div>
      <div className="kpi">
        <p className="mono kpi-label">02 / INTERVIEWS</p>
        <p className="kpi-num">{interviews}</p>
        <p className="mono kpi-meta">SCHEDULED</p>
      </div>
      <div className="kpi">
        <p className="mono kpi-label">03 / HIRED</p>
        <p className="kpi-num">{hired}</p>
        <p className="mono kpi-meta">CLOSED</p>
      </div>
    </section>
  )
}
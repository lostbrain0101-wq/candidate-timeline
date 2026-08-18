interface SplashProps {
  onStart: () => void
}

export function Splash({ onStart }: SplashProps) {
  return (
    <div className="splash">
      <div className="splash-grid" aria-hidden="true" />
      <header className="splash-brand">
        <span className="brand-idx mono">HR/01</span>
        <span className="brand-name">CANDIDATE TIMELINE</span>
      </header>

      <div className="splash-main">
        <p className="splash-index mono">HIRING OPERATIONS // 2026</p>
        <h1 className="splash-title">
          Candidate <em>Timeline</em>
        </h1>
        <p className="splash-sub">
          Track every candidate from application to hire. Structured,
          documented, decisive.
        </p>
        <button type="button" className="start-btn" onClick={onStart}>
          <span className="start-label">Start</span>
          <span className="start-arrow" aria-hidden="true">
            →
          </span>
        </button>
      </div>

      <footer className="splash-footer mono">
        <span>PIPELINE SYSTEM</span>
        <span>V0.1 — BUILD 2026</span>
      </footer>
    </div>
  )
}
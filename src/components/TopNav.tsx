export type View = 'overview' | 'pipeline' | 'candidates'

interface TopNavProps {
  active: View
  onNavigate: (view: View) => void
}

const LINKS: { id: View; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'pipeline', label: 'Pipeline' },
  { id: 'candidates', label: 'Candidates' },
]

export function TopNav({ active, onNavigate }: TopNavProps) {
  return (
    <nav className="topnav">
      <div className="brand">
        <span className="brand-idx mono">01</span>
        <span className="brand-name">CANDIDATE TIMELINE</span>
      </div>
      <div className="nav-links">
        {LINKS.map((link) => (
          <button
            type="button"
            key={link.id}
            className={`nav-link${active === link.id ? ' active' : ''}`}
            onClick={() => onNavigate(link.id)}
          >
            {link.label}
          </button>
        ))}
      </div>
      <div className="nav-meta mono">SYS // ONLINE</div>
    </nav>
  )
}
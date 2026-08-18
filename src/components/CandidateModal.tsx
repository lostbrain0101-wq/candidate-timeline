import { useEffect, useState, type FormEvent } from 'react'
import type { Candidate } from '../types'
import { BulkUpload, type BulkRow } from './BulkUpload'

interface CandidateModalProps {
  candidate: Candidate | null
  onClose: () => void
  onSave: (data: { name: string; email: string; role: string }) => void
  onDelete: (id: string) => void
  onAddNote: (id: string, text: string) => void
  onBulkAdd?: (rows: BulkRow[]) => void
}

export function CandidateModal({
  candidate,
  onClose,
  onSave,
  onDelete,
  onAddNote,
  onBulkAdd,
}: CandidateModalProps) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [role, setRole] = useState('')
  const [note, setNote] = useState('')
  const [tab, setTab] = useState<'single' | 'bulk'>('single')

  useEffect(() => {
    if (candidate) {
      setName(candidate.name)
      setEmail(candidate.email)
      setRole(candidate.role)
    } else {
      setName('')
      setEmail('')
      setRole('')
    }
    setNote('')
    setTab('single')
  }, [candidate])

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!name.trim() || !role.trim()) return
    onSave({ name: name.trim(), email: email.trim(), role: role.trim() })
  }

  function handleNote(e: FormEvent) {
    e.preventDefault()
    if (!candidate || !note.trim()) return
    onAddNote(candidate.id, note.trim())
    setNote('')
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={candidate ? 'Edit candidate' : 'Add candidate'}
      >
        <header className="modal-header">
          <h2>{candidate ? 'Edit candidate' : 'Add candidate'}</h2>
          <button type="button" className="icon-btn" onClick={onClose}>
            ✕
          </button>
        </header>

        {!candidate && (
          <div className="modal-tabs">
            <button
              type="button"
              className={`modal-tab${tab === 'single' ? ' active' : ''}`}
              onClick={() => setTab('single')}
            >
              Single
            </button>
            <button
              type="button"
              className={`modal-tab${tab === 'bulk' ? ' active' : ''}`}
              onClick={() => setTab('bulk')}
            >
              Bulk upload
            </button>
          </div>
        )}

        {!candidate && tab === 'bulk' && onBulkAdd && (
          <BulkUpload onAdd={onBulkAdd} />
        )}

        {(!candidate || tab === 'single') && (
        <form className="modal-form" onSubmit={handleSubmit}>
          <label>
            Name *
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Jane Smith"
              required
            />
          </label>
          <label>
            Role *
            <input
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="Frontend Engineer"
              required
            />
          </label>
          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="jane@example.com"
            />
          </label>
          <div className="modal-actions">
            <button type="submit" className="primary">
              {candidate ? 'Save changes' : 'Add candidate'}
            </button>
            {candidate && (
              <button
                type="button"
                className="danger"
                onClick={() => {
                  if (
                    window.confirm(
                      `Delete ${candidate.name}? This cannot be undone.`,
                    )
                  ) {
                    onDelete(candidate.id)
                  }
                }}
              >
                Delete
              </button>
            )}
          </div>
        </form>
        )}

        {candidate && (
          <>
            <section className="modal-section">
              <h3>Notes</h3>
              <form onSubmit={handleNote} className="note-form">
                <input
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Add a note..."
                />
                <button type="submit" disabled={!note.trim()}>
                  Add
                </button>
              </form>
              {candidate.notes.length === 0 ? (
                <p className="empty">No notes yet</p>
              ) : (
                <ul className="note-list">
                  {candidate.notes.map((n, i) => (
                    <li key={i}>{n}</li>
                  ))}
                </ul>
              )}
            </section>

            <section className="modal-section">
              <h3>History</h3>
              <ol className="timeline">
                {[...candidate.history]
                  .reverse()
                  .map((event) => (
                    <li key={event.id} className={`event event-${event.type}`}>
                      <span className="event-text">{event.text}</span>
                      <span className="event-time">
                        {new Date(event.timestamp).toLocaleString()}
                      </span>
                    </li>
                  ))}
              </ol>
            </section>
          </>
        )}
      </div>
    </div>
  )
}

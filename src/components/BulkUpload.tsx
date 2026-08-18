import { useRef, useState } from 'react'
import * as XLSX from 'xlsx'

export interface BulkRow {
  name: string
  email: string
  role: string
}

interface BulkUploadProps {
  onAdd: (rows: BulkRow[]) => void
}

export function BulkUpload({ onAdd }: BulkUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [rows, setRows] = useState<BulkRow[] | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [fileName, setFileName] = useState<string | null>(null)

  function handleFile(file: File) {
    setError(null)
    setRows(null)
    setFileName(file.name)

    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const data = e.target?.result as ArrayBuffer
        const workbook = XLSX.read(data, { type: 'array' })
        const sheet = workbook.Sheets[workbook.SheetNames[0]]
        const raw = XLSX.utils.sheet_to_json<Record<string, unknown>>(sheet, {
          defval: '',
        })

        const parsed = raw
          .map((r) => ({
            name: String(r.Name ?? r.name ?? '').trim(),
            email: String(r.Email ?? r.email ?? '').trim(),
            role: String(r.Role ?? r.role ?? '').trim(),
          }))
          .filter((r) => r.name && r.role)

        if (parsed.length === 0) {
          setError(
            'No valid rows found. Expected columns: Name, Email, Role.',
          )
          return
        }
        setRows(parsed)
      } catch {
        setError('Could not read this file. Please use a valid .xlsx file.')
      }
    }
    reader.onerror = () =>
      setError('Could not read the file. Please try again.')
    reader.readAsArrayBuffer(file)
  }

  function reset() {
    setRows(null)
    setFileName(null)
    setError(null)
    if (inputRef.current) inputRef.current.value = ''
  }

  function downloadTemplate() {
    const rows = [
      { Name: 'Jane Smith', Email: 'jane.smith@example.com', Role: 'Frontend Engineer' },
      { Name: 'John Doe', Email: 'john.doe@example.com', Role: 'Backend Engineer' },
    ]
    const sheet = XLSX.utils.json_to_sheet(rows)
    sheet['!cols'] = [{ wch: 22 }, { wch: 30 }, { wch: 22 }]
    const workbook = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(workbook, sheet, 'Candidates')
    XLSX.writeFile(workbook, 'candidate-upload-template.xlsx')
  }

  return (
    <div className="bulk">
      <div className="bulk-actions">
        <label className="file-pick">
          <input
            ref={inputRef}
            type="file"
            accept=".xlsx,.xls,.csv"
            onChange={(e) => {
              const file = e.target.files?.[0]
              if (file) handleFile(file)
            }}
          />
          Choose Excel file
        </label>
        <button
          type="button"
          className="file-pick"
          onClick={downloadTemplate}
        >
          Download template
        </button>
        {fileName && (
          <span className="mono file-name">{fileName}</span>
        )}
      </div>

      {error && <p className="bulk-error">{error}</p>}

      {rows && (
        <div className="bulk-preview">
          <div className="bulk-preview-head">
            <span className="mono">
              {rows.length} VALID ROW{rows.length === 1 ? '' : 'S'}
            </span>
            <button type="button" className="link-btn" onClick={reset}>
              Clear
            </button>
          </div>
          <div className="bulk-table-wrap">
            <table className="bulk-table">
              <thead>
                <tr>
                  <th className="mono">Name</th>
                  <th className="mono">Email</th>
                  <th className="mono">Role</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={i}>
                    <td>{r.name}</td>
                    <td>{r.email || '—'}</td>
                    <td>{r.role}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <button
            type="button"
            className="primary bulk-submit"
            onClick={() => {
              onAdd(rows)
              reset()
            }}
          >
            + Add {rows.length} candidate{rows.length === 1 ? '' : 's'}
          </button>
        </div>
      )}
    </div>
  )
}
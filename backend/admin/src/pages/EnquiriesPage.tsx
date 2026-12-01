import { useEffect, useState } from 'react'
import { api } from '../lib/api'

type Enquiry = {
  id: number
  name: string
  email: string
  interest: string
  message: string
  wovenPath: string
  status: string
  staffNotes: string
  createdAt: string
}

const statuses = ['new', 'contacted', 'planned', 'closed']

export function EnquiriesPage() {
  const [rows, setRows] = useState<Enquiry[]>([])
  const [selected, setSelected] = useState<Enquiry | null>(null)
  const [status, setStatus] = useState('')
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  const load = () => {
    const params = new URLSearchParams()
    if (status) params.set('status', status)
    api<Enquiry[]>(`/api/enquiries?${params}`)
      .then((data) => {
        setRows(data)
        setSelected((prev) => data.find((d) => d.id === prev?.id) || data[0] || null)
      })
      .catch((err) => setError(err instanceof Error ? err.message : 'Failed to load'))
  }

  useEffect(() => {
    load()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status])

  const save = async () => {
    if (!selected) return
    setSaving(true)
    try {
      const updated = await api<Enquiry>(`/api/enquiries/${selected.id}`, {
        method: 'PATCH',
        body: JSON.stringify({ status: selected.status, staffNotes: selected.staffNotes || '' }),
      })
      setSelected(updated)
      load()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Save failed')
    } finally {
      setSaving(false)
    }
  }

  return (
    <>
      <div className="topbar">
        <div>
          <h1>Enquiries</h1>
          <p>Contact desk + Path Weaver imports land here.</p>
        </div>
      </div>
      {error ? <div className="error">{error}</div> : null}
      <div className="toolbar">
        <select value={status} onChange={(e) => setStatus(e.target.value)} style={{ maxWidth: 180 }}>
          <option value="">All statuses</option>
          {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>
      <div className="split">
        <section className="panel">
          <h2>Inbox ({rows.length})</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr><th>Guest</th><th>Interest</th><th>Status</th><th>When</th></tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr
                    key={row.id}
                    onClick={() => setSelected(row)}
                    style={{ cursor: 'pointer', background: selected?.id === row.id ? 'rgba(201,162,39,0.12)' : undefined }}
                  >
                    <td>{row.name}</td>
                    <td>{row.interest}</td>
                    <td><span className={`badge ${row.status}`}>{row.status}</span></td>
                    <td>{new Date(row.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <section className="panel detail-card">
          <h2>Enquiry detail</h2>
          {!selected ? <p className="muted">Select an enquiry.</p> : (
            <div className="stack">
              <div>
                <strong>{selected.name}</strong>
                <div className="muted">{selected.email}</div>
              </div>
              <div><em className="muted">Interest</em><div>{selected.interest}</div></div>
              {selected.wovenPath ? (
                <div>
                  <em className="muted">Path Weaver</em>
                  <div>{selected.wovenPath}</div>
                </div>
              ) : null}
              <p style={{ whiteSpace: 'pre-wrap' }}>{selected.message}</p>
              <div className="field">
                <label>Status</label>
                <select value={selected.status} onChange={(e) => setSelected({ ...selected, status: e.target.value })}>
                  {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div className="field">
                <label>Staff notes</label>
                <textarea
                  value={selected.staffNotes || ''}
                  onChange={(e) => setSelected({ ...selected, staffNotes: e.target.value })}
                />
              </div>
              <button type="button" className="btn btn-primary" onClick={save} disabled={saving}>
                {saving ? 'Saving…' : 'Save enquiry'}
              </button>
            </div>
          )}
        </section>
      </div>
    </>
  )
}

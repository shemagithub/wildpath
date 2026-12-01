import { useEffect, useState } from 'react'
import { api } from '../lib/api'

type Booking = {
  id: number
  code: string
  serviceTitle: string
  name: string
  email: string
  phone: string
  date: string
  guests: number
  notes: string
  status: string
  staffNotes: string
  priceFrom: number
  currency: string
  createdAt: string
}

const statuses = ['new', 'contacted', 'confirmed', 'declined', 'completed']

export function BookingsPage() {
  const [rows, setRows] = useState<Booking[]>([])
  const [selected, setSelected] = useState<Booking | null>(null)
  const [status, setStatus] = useState('')
  const [q, setQ] = useState('')
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  const load = () => {
    const params = new URLSearchParams()
    if (status) params.set('status', status)
    if (q) params.set('q', q)
    api<Booking[]>(`/api/bookings?${params}`)
      .then((data) => {
        setRows(data)
        if (selected) setSelected(data.find((d) => d.id === selected.id) || data[0] || null)
        else setSelected(data[0] || null)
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
    setError('')
    try {
      const updated = await api<Booking>(`/api/bookings/${selected.id}`, {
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
          <h1>Bookings</h1>
          <p>Monitor requests, update status, and keep staff notes clear.</p>
        </div>
      </div>

      {error ? <div className="error">{error}</div> : null}

      <div className="toolbar">
        <input
          placeholder="Search code, guest, email…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && load()}
          style={{ maxWidth: 280 }}
        />
        <select value={status} onChange={(e) => setStatus(e.target.value)} style={{ maxWidth: 180 }}>
          <option value="">All statuses</option>
          {statuses.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        <button type="button" className="btn btn-soft btn-sm" onClick={load}>Search</button>
      </div>

      <div className="split">
        <section className="panel">
          <h2>Inbox ({rows.length})</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Code</th>
                  <th>Guest</th>
                  <th>Service</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr
                    key={row.id}
                    onClick={() => setSelected(row)}
                    style={{ cursor: 'pointer', background: selected?.id === row.id ? 'rgba(201,162,39,0.12)' : undefined }}
                  >
                    <td>{row.code}</td>
                    <td>{row.name}</td>
                    <td>{row.serviceTitle}</td>
                    <td>{row.date}</td>
                    <td><span className={`badge ${row.status}`}>{row.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="panel detail-card">
          <h2>Booking detail</h2>
          {!selected ? (
            <p className="muted">Select a booking to manage it.</p>
          ) : (
            <div className="stack">
              <div>
                <strong>{selected.code}</strong>
                <div className="muted">{selected.serviceTitle}</div>
              </div>
              <div>
                <div>{selected.name}</div>
                <div className="muted">{selected.email} · {selected.phone}</div>
              </div>
              <div className="muted">
                {selected.date} · {selected.guests} guests · from {selected.currency} {selected.priceFrom}
              </div>
              {selected.notes ? <p>{selected.notes}</p> : null}
              <div className="field">
                <label>Status</label>
                <select
                  value={selected.status}
                  onChange={(e) => setSelected({ ...selected, status: e.target.value })}
                >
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
                {saving ? 'Saving…' : 'Save booking'}
              </button>
            </div>
          )}
        </section>
      </div>
    </>
  )
}

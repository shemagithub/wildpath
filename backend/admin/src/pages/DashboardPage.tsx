import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../lib/api'

type Dashboard = {
  stats: Record<string, number>
  bookingsByStatus: Array<{ status: string; c: number }>
  enquiriesByStatus: Array<{ status: string; c: number }>
  recentBookings: Array<Record<string, unknown>>
  recentEnquiries: Array<Record<string, unknown>>
  activity: Array<Record<string, unknown>>
  flags: Array<{ key: string; enabled: number }>
  habitat: Array<{ id: string; label: string; value: number; unit: string }>
}

export function DashboardPage() {
  const [data, setData] = useState<Dashboard | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    api<Dashboard>('/api/dashboard')
      .then(setData)
      .catch((err) => setError(err instanceof Error ? err.message : 'Failed to load'))
  }, [])

  if (error) return <div className="error">{error}</div>
  if (!data) return <p className="muted">Loading desk overview…</p>

  const s = data.stats

  return (
    <>
      <div className="topbar">
        <div>
          <h1>Operations desk</h1>
          <p>Live view of bookings, enquiries, content, and field systems.</p>
        </div>
        <Link className="btn btn-dark btn-sm" to="/bookings">
          Review bookings
        </Link>
      </div>

      <div className="grid-stats">
        <div className="stat-card"><em>New bookings</em><strong>{s.bookingsNew}</strong></div>
        <div className="stat-card"><em>New enquiries</em><strong>{s.enquiriesNew}</strong></div>
        <div className="stat-card"><em>Live services</em><strong>{s.servicesPublished}</strong></div>
        <div className="stat-card"><em>Published articles</em><strong>{s.articlesPublished}</strong></div>
      </div>

      <div className="panel-grid">
        <section className="panel">
          <h2>Recent bookings</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Code</th>
                  <th>Guest</th>
                  <th>Service</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {data.recentBookings.map((b) => (
                  <tr key={String(b.id)}>
                    <td>{String(b.code)}</td>
                    <td>{String(b.name)}</td>
                    <td>{String(b.service_title)}</td>
                    <td><span className={`badge ${String(b.status)}`}>{String(b.status)}</span></td>
                  </tr>
                ))}
                {data.recentBookings.length === 0 ? (
                  <tr><td colSpan={4} className="muted">No bookings yet — waiting on the trail.</td></tr>
                ) : null}
              </tbody>
            </table>
          </div>
        </section>

        <section className="panel">
          <h2>System flags</h2>
          <div className="stack">
            {data.flags.map((f) => (
              <div key={f.key} className="flag-row">
                <span>{f.key.replaceAll('_', ' ')}</span>
                <span className={`badge ${f.enabled ? 'confirmed' : 'declined'}`}>
                  {f.enabled ? 'on' : 'off'}
                </span>
              </div>
            ))}
          </div>
          <div style={{ marginTop: '0.9rem' }}>
            <Link className="btn btn-soft btn-sm" to="/systems">Manage field systems</Link>
          </div>
        </section>
      </div>

      <div className="panel-grid">
        <section className="panel">
          <h2>Habitat Pulse snapshot</h2>
          <div className="metric-grid">
            {data.habitat.map((m) => (
              <div className="metric-card" key={m.id}>
                <em className="muted">{m.label}</em>
                <strong>{m.value}</strong>
                <span className="muted">{m.unit}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="panel">
          <h2>Activity</h2>
          <div className="stack">
            {data.activity.slice(0, 8).map((a) => (
              <div key={String(a.id)}>
                <strong>{String(a.kind)}</strong>
                <div className="muted">{String(a.message)}</div>
                <small className="muted">{new Date(String(a.created_at)).toLocaleString()}</small>
              </div>
            ))}
            {data.activity.length === 0 ? <p className="muted">No activity logged yet.</p> : null}
          </div>
        </section>
      </div>
    </>
  )
}

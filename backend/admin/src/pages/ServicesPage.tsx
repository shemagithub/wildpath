import { useEffect, useState } from 'react'
import { api } from '../lib/api'

type Service = {
  id: string
  title: string
  category: string
  summary: string
  detail: string
  duration: string
  group: string
  priceFrom: number
  currency: string
  includes: string[]
  image: string
  related: string[]
  published: boolean
}

export function ServicesPage() {
  const [rows, setRows] = useState<Service[]>([])
  const [selected, setSelected] = useState<Service | null>(null)
  const [error, setError] = useState('')
  const [ok, setOk] = useState('')
  const [saving, setSaving] = useState(false)

  const load = () =>
    api<Service[]>('/api/services/admin/all')
      .then((data) => {
        setRows(data)
        setSelected((prev) => data.find((d) => d.id === prev?.id) || data[0] || null)
      })
      .catch((err) => setError(err instanceof Error ? err.message : 'Failed to load'))

  useEffect(() => {
    load()
  }, [])

  const save = async () => {
    if (!selected) return
    setSaving(true)
    setError('')
    setOk('')
    try {
      const updated = await api<Service>(`/api/services/${selected.id}`, {
        method: 'PUT',
        body: JSON.stringify(selected),
      })
      setSelected(updated)
      setOk('Service saved')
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
          <h1>Services</h1>
          <p>Control catalog pricing, copy, publish state, and related links.</p>
        </div>
      </div>
      {error ? <div className="error">{error}</div> : null}
      {ok ? <div className="success">{ok}</div> : null}
      <div className="split">
        <section className="panel">
          <h2>Catalog ({rows.length})</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr><th>Title</th><th>Category</th><th>Price</th><th>Live</th></tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr
                    key={row.id}
                    onClick={() => setSelected(row)}
                    style={{ cursor: 'pointer', background: selected?.id === row.id ? 'rgba(201,162,39,0.12)' : undefined }}
                  >
                    <td>{row.title}</td>
                    <td>{row.category}</td>
                    <td>{row.currency} {row.priceFrom}</td>
                    <td><span className={`badge ${row.published ? 'confirmed' : 'declined'}`}>{row.published ? 'yes' : 'no'}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <section className="panel detail-card">
          <h2>Edit service</h2>
          {!selected ? <p className="muted">Select a service.</p> : (
            <div className="stack">
              <div className="field"><label>Title</label><input value={selected.title} onChange={(e) => setSelected({ ...selected, title: e.target.value })} /></div>
              <div className="field"><label>Category</label><input value={selected.category} onChange={(e) => setSelected({ ...selected, category: e.target.value })} /></div>
              <div className="field"><label>Summary</label><textarea value={selected.summary} onChange={(e) => setSelected({ ...selected, summary: e.target.value })} /></div>
              <div className="field"><label>Detail</label><textarea value={selected.detail} onChange={(e) => setSelected({ ...selected, detail: e.target.value })} /></div>
              <div className="field"><label>Duration</label><input value={selected.duration} onChange={(e) => setSelected({ ...selected, duration: e.target.value })} /></div>
              <div className="field"><label>Group</label><input value={selected.group} onChange={(e) => setSelected({ ...selected, group: e.target.value })} /></div>
              <div className="field"><label>Price from</label><input type="number" value={selected.priceFrom} onChange={(e) => setSelected({ ...selected, priceFrom: Number(e.target.value) })} /></div>
              <div className="field"><label>Includes (comma separated)</label><input value={selected.includes.join(', ')} onChange={(e) => setSelected({ ...selected, includes: e.target.value.split(',').map((s) => s.trim()).filter(Boolean) })} /></div>
              <div className="field"><label>Image URL</label><input value={selected.image} onChange={(e) => setSelected({ ...selected, image: e.target.value })} /></div>
              <label style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <input type="checkbox" checked={selected.published} onChange={(e) => setSelected({ ...selected, published: e.target.checked })} />
                Published on public site
              </label>
              <button type="button" className="btn btn-primary" onClick={save} disabled={saving}>{saving ? 'Saving…' : 'Save service'}</button>
            </div>
          )}
        </section>
      </div>
    </>
  )
}

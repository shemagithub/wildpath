import { useEffect, useState } from 'react'
import { api } from '../lib/api'

type Article = {
  id: string
  title: string
  excerpt: string
  category: string
  readMinutes: number
  date: string
  image: string
  body: string[]
  published: boolean
}

export function ArticlesPage() {
  const [rows, setRows] = useState<Article[]>([])
  const [selected, setSelected] = useState<Article | null>(null)
  const [error, setError] = useState('')
  const [ok, setOk] = useState('')
  const [saving, setSaving] = useState(false)

  const load = () =>
    api<Article[]>('/api/articles/admin/all')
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
      const updated = await api<Article>(`/api/articles/${selected.id}`, {
        method: 'PUT',
        body: JSON.stringify(selected),
      })
      setSelected(updated)
      setOk('Article saved')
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
          <h1>Articles</h1>
          <p>Edit field notes, categories, and publish state.</p>
        </div>
      </div>
      {error ? <div className="error">{error}</div> : null}
      {ok ? <div className="success">{ok}</div> : null}
      <div className="split">
        <section className="panel">
          <h2>Library ({rows.length})</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr><th>Title</th><th>Category</th><th>Date</th><th>Live</th></tr>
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
                    <td>{row.date}</td>
                    <td><span className={`badge ${row.published ? 'confirmed' : 'declined'}`}>{row.published ? 'yes' : 'no'}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <section className="panel detail-card">
          <h2>Edit article</h2>
          {!selected ? <p className="muted">Select an article.</p> : (
            <div className="stack">
              <div className="field"><label>Title</label><input value={selected.title} onChange={(e) => setSelected({ ...selected, title: e.target.value })} /></div>
              <div className="field"><label>Category</label><input value={selected.category} onChange={(e) => setSelected({ ...selected, category: e.target.value })} /></div>
              <div className="field"><label>Excerpt</label><textarea value={selected.excerpt} onChange={(e) => setSelected({ ...selected, excerpt: e.target.value })} /></div>
              <div className="field"><label>Date</label><input type="date" value={selected.date} onChange={(e) => setSelected({ ...selected, date: e.target.value })} /></div>
              <div className="field"><label>Read minutes</label><input type="number" value={selected.readMinutes} onChange={(e) => setSelected({ ...selected, readMinutes: Number(e.target.value) })} /></div>
              <div className="field"><label>Image URL</label><input value={selected.image} onChange={(e) => setSelected({ ...selected, image: e.target.value })} /></div>
              <div className="field">
                <label>Body (one paragraph per line)</label>
                <textarea
                  value={selected.body.join('\n\n')}
                  onChange={(e) =>
                    setSelected({
                      ...selected,
                      body: e.target.value
                        .split(/\n\s*\n/)
                        .map((p) => p.trim())
                        .filter(Boolean),
                    })
                  }
                  style={{ minHeight: 180 }}
                />
              </div>
              <label style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <input type="checkbox" checked={selected.published} onChange={(e) => setSelected({ ...selected, published: e.target.checked })} />
                Published on public site
              </label>
              <button type="button" className="btn btn-primary" onClick={save} disabled={saving}>{saving ? 'Saving…' : 'Save article'}</button>
            </div>
          )}
        </section>
      </div>
    </>
  )
}

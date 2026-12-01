import { useEffect, useState } from 'react'
import { api } from '../lib/api'

type Company = {
  name: string
  tag: string
  fullName: string
  tagline: string
  email: string
  phone: string
  location: string
}

type ContentPayload = {
  company: Company
  adventures: Array<Record<string, unknown>>
  destinations: Array<Record<string, unknown>>
  conservationPoints: Array<Record<string, unknown>>
}

export function ContentPage() {
  const [data, setData] = useState<ContentPayload | null>(null)
  const [error, setError] = useState('')
  const [ok, setOk] = useState('')
  const [saving, setSaving] = useState(false)

  const load = () =>
    api<ContentPayload>('/api/content/admin/site')
      .then(setData)
      .catch((err) => setError(err instanceof Error ? err.message : 'Failed to load'))

  useEffect(() => {
    load()
  }, [])

  const saveCompany = async () => {
    if (!data) return
    setSaving(true)
    setError('')
    setOk('')
    try {
      await api('/api/content/admin/company', {
        method: 'PUT',
        body: JSON.stringify(data.company),
      })
      setOk('Company settings saved')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Save failed')
    } finally {
      setSaving(false)
    }
  }

  if (!data) return error ? <div className="error">{error}</div> : <p className="muted">Loading content…</p>

  return (
    <>
      <div className="topbar">
        <div>
          <h1>Site content</h1>
          <p>Company desk details, adventures, destinations, and conservation copy.</p>
        </div>
      </div>
      {error ? <div className="error">{error}</div> : null}
      {ok ? <div className="success">{ok}</div> : null}

      <section className="panel" style={{ marginBottom: '1rem' }}>
        <h2>Company</h2>
        <div className="metric-grid">
          {(['fullName', 'tagline', 'email', 'phone', 'location', 'name'] as const).map((key) => (
            <div className="field" key={key}>
              <label>{key}</label>
              <input
                value={data.company[key]}
                onChange={(e) =>
                  setData({ ...data, company: { ...data.company, [key]: e.target.value } })
                }
              />
            </div>
          ))}
        </div>
        <button type="button" className="btn btn-primary" onClick={saveCompany} disabled={saving}>
          {saving ? 'Saving…' : 'Save company'}
        </button>
      </section>

      <div className="panel-grid">
        <section className="panel">
          <h2>Adventures</h2>
          <div className="stack">
            {data.adventures.map((adv) => (
              <AdventureEditor
                key={String(adv.id)}
                adventure={adv}
                onSaved={() => {
                  setOk('Adventure saved')
                  load()
                }}
                onError={setError}
              />
            ))}
          </div>
        </section>
        <section className="panel">
          <h2>Conservation points</h2>
          <div className="stack">
            {data.conservationPoints.map((point) => (
              <ConservationEditor
                key={String(point.id)}
                point={point}
                onSaved={() => {
                  setOk('Conservation point saved')
                  load()
                }}
                onError={setError}
              />
            ))}
          </div>
        </section>
      </div>
    </>
  )
}

function AdventureEditor({
  adventure,
  onSaved,
  onError,
}: {
  adventure: Record<string, unknown>
  onSaved: () => void
  onError: (msg: string) => void
}) {
  const [form, setForm] = useState({
    title: String(adventure.title || ''),
    summary: String(adventure.summary || ''),
    detail: String(adventure.detail || ''),
    image: String(adventure.image || ''),
    accent: String(adventure.accent || ''),
    published: Boolean(adventure.published),
  })
  const [saving, setSaving] = useState(false)

  return (
    <div className="metric-card">
      <strong style={{ fontSize: '1.1rem' }}>{form.title}</strong>
      <div className="field"><label>Summary</label><textarea value={form.summary} onChange={(e) => setForm({ ...form, summary: e.target.value })} /></div>
      <div className="field"><label>Accent</label><input value={form.accent} onChange={(e) => setForm({ ...form, accent: e.target.value })} /></div>
      <button
        type="button"
        className="btn btn-soft btn-sm"
        disabled={saving}
        onClick={async () => {
          setSaving(true)
          try {
            await api(`/api/content/admin/adventures/${adventure.id}`, {
              method: 'PUT',
              body: JSON.stringify(form),
            })
            onSaved()
          } catch (err) {
            onError(err instanceof Error ? err.message : 'Save failed')
          } finally {
            setSaving(false)
          }
        }}
      >
        Save adventure
      </button>
    </div>
  )
}

function ConservationEditor({
  point,
  onSaved,
  onError,
}: {
  point: Record<string, unknown>
  onSaved: () => void
  onError: (msg: string) => void
}) {
  const [form, setForm] = useState({
    title: String(point.title || ''),
    text: String(point.text || ''),
  })
  const [saving, setSaving] = useState(false)

  return (
    <div className="metric-card">
      <div className="field"><label>Title</label><input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></div>
      <div className="field"><label>Text</label><textarea value={form.text} onChange={(e) => setForm({ ...form, text: e.target.value })} /></div>
      <button
        type="button"
        className="btn btn-soft btn-sm"
        disabled={saving}
        onClick={async () => {
          setSaving(true)
          try {
            await api(`/api/content/admin/conservation/${point.id}`, {
              method: 'PUT',
              body: JSON.stringify(form),
            })
            onSaved()
          } catch (err) {
            onError(err instanceof Error ? err.message : 'Save failed')
          } finally {
            setSaving(false)
          }
        }}
      >
        Save point
      </button>
    </div>
  )
}

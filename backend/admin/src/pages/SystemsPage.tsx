import { useEffect, useState } from 'react'
import { api } from '../lib/api'

type SystemsPayload = {
  flags: Array<{ key: string; enabled: number; updated_at: string }>
  dawnRegions: Array<{
    id: string
    name: string
    country: string
    peak: number[]
    chorus: { start: string; end: string }
    highlight: string
  }>
  habitatMetrics: Array<{ id: string; label: string; value: number; unit: string }>
  pathModules: Array<{ id: string; label: string; days: number; eco: number; type: string; published: number }>
  speciesSignals: Array<{ id: number; name: string; call: string; habitat: string; season: string; rarity: string }>
}

export function SystemsPage() {
  const [data, setData] = useState<SystemsPayload | null>(null)
  const [error, setError] = useState('')
  const [ok, setOk] = useState('')

  const load = () =>
    api<SystemsPayload>('/api/systems/admin')
      .then(setData)
      .catch((err) => setError(err instanceof Error ? err.message : 'Failed to load'))

  useEffect(() => {
    load()
  }, [])

  if (!data) return error ? <div className="error">{error}</div> : <p className="muted">Loading field systems…</p>

  return (
    <>
      <div className="topbar">
        <div>
          <h1>Field systems</h1>
          <p>Toggle public tools and control Dawn Index, Habitat Pulse, and Path Weaver data.</p>
        </div>
      </div>
      {error ? <div className="error">{error}</div> : null}
      {ok ? <div className="success">{ok}</div> : null}

      <section className="panel" style={{ marginBottom: '1rem' }}>
        <h2>System switches</h2>
        <div className="flag-list">
          {data.flags.map((flag) => (
            <div className="flag-row" key={flag.key}>
              <div>
                <strong>{flag.key.replaceAll('_', ' ')}</strong>
                <div className="muted">Updated {new Date(flag.updated_at).toLocaleString()}</div>
              </div>
              <button
                type="button"
                className={`toggle ${flag.enabled ? 'on' : ''}`}
                aria-pressed={Boolean(flag.enabled)}
                onClick={async () => {
                  try {
                    await api(`/api/systems/flags/${flag.key}`, {
                      method: 'PATCH',
                      body: JSON.stringify({ enabled: !flag.enabled }),
                    })
                    setOk(`${flag.key.replaceAll('_', ' ')} updated`)
                    load()
                  } catch (err) {
                    setError(err instanceof Error ? err.message : 'Update failed')
                  }
                }}
              />
            </div>
          ))}
        </div>
      </section>

      <div className="panel-grid">
        <section className="panel">
          <h2>Habitat Pulse metrics</h2>
          <div className="stack">
            {data.habitatMetrics.map((metric) => (
              <HabitatEditor
                key={metric.id}
                metric={metric}
                onSaved={() => {
                  setOk('Habitat metric saved')
                  load()
                }}
                onError={setError}
              />
            ))}
          </div>
        </section>

        <section className="panel">
          <h2>Path Weaver modules</h2>
          <div className="stack">
            {data.pathModules.map((mod) => (
              <PathEditor
                key={mod.id}
                mod={mod}
                onSaved={() => {
                  setOk('Path module saved')
                  load()
                }}
                onError={setError}
              />
            ))}
          </div>
        </section>
      </div>

      <div className="panel-grid" style={{ marginTop: '1rem' }}>
        <section className="panel">
          <h2>Dawn Index corridors</h2>
          <div className="stack">
            {data.dawnRegions.map((region) => (
              <DawnEditor
                key={region.id}
                region={region}
                onSaved={() => {
                  setOk('Dawn region saved')
                  load()
                }}
                onError={setError}
              />
            ))}
          </div>
        </section>
        <section className="panel">
          <h2>Species signals</h2>
          <div className="stack">
            {data.speciesSignals.map((species) => (
              <SpeciesEditor
                key={species.id}
                species={species}
                onSaved={() => {
                  setOk('Species signal saved')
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

function HabitatEditor({
  metric,
  onSaved,
  onError,
}: {
  metric: { id: string; label: string; value: number; unit: string }
  onSaved: () => void
  onError: (msg: string) => void
}) {
  const [form, setForm] = useState(metric)
  const [saving, setSaving] = useState(false)
  return (
    <div className="metric-card">
      <div className="field"><label>Label</label><input value={form.label} onChange={(e) => setForm({ ...form, label: e.target.value })} /></div>
      <div className="field"><label>Value</label><input type="number" value={form.value} onChange={(e) => setForm({ ...form, value: Number(e.target.value) })} /></div>
      <div className="field"><label>Unit</label><input value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })} /></div>
      <button
        type="button"
        className="btn btn-soft btn-sm"
        disabled={saving}
        onClick={async () => {
          setSaving(true)
          try {
            await api(`/api/systems/habitat/${metric.id}`, { method: 'PUT', body: JSON.stringify(form) })
            onSaved()
          } catch (err) {
            onError(err instanceof Error ? err.message : 'Save failed')
          } finally {
            setSaving(false)
          }
        }}
      >
        Save metric
      </button>
    </div>
  )
}

function PathEditor({
  mod,
  onSaved,
  onError,
}: {
  mod: { id: string; label: string; days: number; eco: number; type: string; published: number }
  onSaved: () => void
  onError: (msg: string) => void
}) {
  const [form, setForm] = useState({
    label: mod.label,
    days: mod.days,
    eco: mod.eco,
    type: mod.type,
    published: Boolean(mod.published),
  })
  const [saving, setSaving] = useState(false)
  return (
    <div className="metric-card">
      <div className="field"><label>Label</label><input value={form.label} onChange={(e) => setForm({ ...form, label: e.target.value })} /></div>
      <div className="field"><label>Days</label><input type="number" value={form.days} onChange={(e) => setForm({ ...form, days: Number(e.target.value) })} /></div>
      <div className="field"><label>Eco score</label><input type="number" min={1} max={10} value={form.eco} onChange={(e) => setForm({ ...form, eco: Number(e.target.value) })} /></div>
      <div className="field"><label>Type</label><input value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} /></div>
      <label style={{ display: 'flex', gap: '0.45rem', alignItems: 'center', marginBottom: '0.6rem' }}>
        <input type="checkbox" checked={form.published} onChange={(e) => setForm({ ...form, published: e.target.checked })} />
        Published
      </label>
      <button
        type="button"
        className="btn btn-soft btn-sm"
        disabled={saving}
        onClick={async () => {
          setSaving(true)
          try {
            await api(`/api/systems/path-modules/${mod.id}`, { method: 'PUT', body: JSON.stringify(form) })
            onSaved()
          } catch (err) {
            onError(err instanceof Error ? err.message : 'Save failed')
          } finally {
            setSaving(false)
          }
        }}
      >
        Save module
      </button>
    </div>
  )
}

function DawnEditor({
  region,
  onSaved,
  onError,
}: {
  region: {
    id: string
    name: string
    country: string
    peak: number[]
    chorus: { start: string; end: string }
    highlight: string
  }
  onSaved: () => void
  onError: (msg: string) => void
}) {
  const [form, setForm] = useState({
    ...region,
    peakText: region.peak.join(', '),
  })
  const [saving, setSaving] = useState(false)
  return (
    <div className="metric-card">
      <strong>{region.name}</strong>
      <div className="field"><label>Country</label><input value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} /></div>
      <div className="field"><label>Peak months (1-12)</label><input value={form.peakText} onChange={(e) => setForm({ ...form, peakText: e.target.value })} /></div>
      <div className="field"><label>Chorus start</label><input value={form.chorus.start} onChange={(e) => setForm({ ...form, chorus: { ...form.chorus, start: e.target.value } })} /></div>
      <div className="field"><label>Chorus end</label><input value={form.chorus.end} onChange={(e) => setForm({ ...form, chorus: { ...form.chorus, end: e.target.value } })} /></div>
      <div className="field"><label>Highlight</label><textarea value={form.highlight} onChange={(e) => setForm({ ...form, highlight: e.target.value })} /></div>
      <button
        type="button"
        className="btn btn-soft btn-sm"
        disabled={saving}
        onClick={async () => {
          setSaving(true)
          try {
            await api(`/api/systems/dawn/${region.id}`, {
              method: 'PUT',
              body: JSON.stringify({
                name: form.name,
                country: form.country,
                peak: form.peakText.split(',').map((n) => Number(n.trim())).filter(Boolean),
                chorus: form.chorus,
                highlight: form.highlight,
              }),
            })
            onSaved()
          } catch (err) {
            onError(err instanceof Error ? err.message : 'Save failed')
          } finally {
            setSaving(false)
          }
        }}
      >
        Save corridor
      </button>
    </div>
  )
}

function SpeciesEditor({
  species,
  onSaved,
  onError,
}: {
  species: { id: number; name: string; call: string; habitat: string; season: string; rarity: string }
  onSaved: () => void
  onError: (msg: string) => void
}) {
  const [form, setForm] = useState(species)
  const [saving, setSaving] = useState(false)
  return (
    <div className="metric-card">
      <div className="field"><label>Name</label><input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
      <div className="field"><label>Call</label><input value={form.call} onChange={(e) => setForm({ ...form, call: e.target.value })} /></div>
      <div className="field"><label>Habitat</label><input value={form.habitat} onChange={(e) => setForm({ ...form, habitat: e.target.value })} /></div>
      <div className="field"><label>Season</label><input value={form.season} onChange={(e) => setForm({ ...form, season: e.target.value })} /></div>
      <div className="field"><label>Rarity</label><input value={form.rarity} onChange={(e) => setForm({ ...form, rarity: e.target.value })} /></div>
      <button
        type="button"
        className="btn btn-soft btn-sm"
        disabled={saving}
        onClick={async () => {
          setSaving(true)
          try {
            await api(`/api/systems/species/${species.id}`, { method: 'PUT', body: JSON.stringify(form) })
            onSaved()
          } catch (err) {
            onError(err instanceof Error ? err.message : 'Save failed')
          } finally {
            setSaving(false)
          }
        }}
      >
        Save species
      </button>
    </div>
  )
}

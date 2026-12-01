import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { pathModules } from '../../data/features'

type ModuleId = (typeof pathModules)[number]['id']

export function PathWeaver() {
  const [path, setPath] = useState<ModuleId[]>(['bird-watch', 'ridge-hike', 'water-paddle'])

  const selected = useMemo(
    () => path.map((id) => pathModules.find((m) => m.id === id)!).filter(Boolean),
    [path],
  )

  const totals = useMemo(() => {
    const days = selected.reduce((sum, item) => sum + item.days, 0)
    const eco =
      selected.length === 0
        ? 0
        : Math.round(selected.reduce((sum, item) => sum + item.eco, 0) / selected.length)
    return { days, eco, steps: selected.length }
  }, [selected])

  const toggle = (id: ModuleId) => {
    setPath((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]))
  }

  return (
    <section className="feature-block path-weaver" aria-labelledby="path-weaver-title">
      <div className="feature-head">
        <p className="section-label">WildPath exclusive</p>
        <h2 id="path-weaver-title" className="section-title">
          Path Weaver
        </h2>
        <p className="section-lead">
          Build a living itinerary by weaving birding, conservation, rides, hikes, and water days
          into one route — then send it as your enquiry blueprint.
        </p>
      </div>

      <div className="weaver-grid">
        <div className="weaver-palette" role="group" aria-label="Path modules">
          {pathModules.map((mod) => {
            const active = path.includes(mod.id)
            return (
              <button
                key={mod.id}
                type="button"
                className={`weaver-chip${active ? ' active' : ''}`}
                aria-pressed={active}
                onClick={() => toggle(mod.id)}
              >
                <span className="weaver-type">{mod.type}</span>
                <strong>{mod.label}</strong>
                <span>
                  {mod.days}d · eco {mod.eco}/10
                </span>
              </button>
            )
          })}
        </div>

        <div className="weaver-board">
          <div className="weaver-stats">
            <div>
              <strong>{totals.steps}</strong>
              <span>woven steps</span>
            </div>
            <div>
              <strong>{totals.days}</strong>
              <span>journey days</span>
            </div>
            <div>
              <strong>{totals.eco}</strong>
              <span>eco score</span>
            </div>
          </div>

          <ol className="weaver-path">
            {selected.length === 0 ? (
              <li className="weaver-empty">Choose modules to weave your path.</li>
            ) : (
              selected.map((item, index) => (
                <li key={`${item.id}-${index}`}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <strong>{item.label}</strong>
                    <p>
                      {item.type} · {item.days} day{item.days > 1 ? 's' : ''}
                    </p>
                  </div>
                </li>
              ))
            )}
          </ol>

          <Link
            className="btn btn-dark"
            to={`/contact?path=${encodeURIComponent(selected.map((s) => s.label).join(' → '))}`}
          >
            Send this woven path
          </Link>
        </div>
      </div>
    </section>
  )
}

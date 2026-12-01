import { useMemo, useState } from 'react'
import { dawnRegions, months } from '../../data/features'
import { speciesSignals } from '../../data/features'

export function DawnIndex() {
  const now = new Date().getMonth()
  const [month, setMonth] = useState(now)
  const [regionId, setRegionId] = useState<(typeof dawnRegions)[number]['id']>('northern')
  const [speciesIndex, setSpeciesIndex] = useState(0)

  const region = dawnRegions.find((item) => item.id === regionId) ?? dawnRegions[0]
  const monthNumber = month + 1

  const score = useMemo(() => {
    const peak = region.peak.includes(monthNumber as never)
    const shoulder = region.peak.some((m) => Math.abs(m - monthNumber) === 1 || Math.abs(m - monthNumber) === 11)
    if (peak) return { value: 92, label: 'Prime chorus window', tone: 'high' as const }
    if (shoulder) return { value: 74, label: 'Strong transition weeks', tone: 'mid' as const }
    return { value: 58, label: 'Quiet study days', tone: 'low' as const }
  }, [monthNumber, region.peak])

  const species = speciesSignals[speciesIndex]

  return (
    <section className="feature-block dawn-index" aria-labelledby="dawn-index-title">
      <div className="feature-head">
        <p className="section-label">WildPath exclusive</p>
        <h2 id="dawn-index-title" className="section-title">
          Dawn Index
        </h2>
        <p className="section-lead">
          A live-feeling birding window engine — pick a month and corridor to see chorus timing,
          activity score, and a field signal for what you may hear first.
        </p>
      </div>

      <div className="dawn-grid">
        <div className="dawn-controls">
          <label className="field">
            <span>Month</span>
            <select value={month} onChange={(e) => setMonth(Number(e.target.value))}>
              {months.map((name, index) => (
                <option key={name} value={index}>
                  {name}
                </option>
              ))}
            </select>
          </label>

          <fieldset className="dawn-regions">
            <legend>Corridor</legend>
            {dawnRegions.map((item) => (
              <button
                key={item.id}
                type="button"
                className={regionId === item.id ? 'active' : ''}
                onClick={() => setRegionId(item.id)}
              >
                <strong>{item.name}</strong>
                <span>{item.country}</span>
              </button>
            ))}
          </fieldset>
        </div>

        <div className={`dawn-panel tone-${score.tone}`}>
          <p className="dawn-score-label">{score.label}</p>
          <p className="dawn-score" aria-live="polite">
            {score.value}
            <span>/100</span>
          </p>
          <div className="dawn-meter" aria-hidden="true">
            <span style={{ width: `${score.value}%` }} />
          </div>
          <dl className="dawn-meta">
            <div>
              <dt>Chorus window</dt>
              <dd>
                {region.chorus.start} – {region.chorus.end}
              </dd>
            </div>
            <div>
              <dt>Field note</dt>
              <dd>{region.highlight}</dd>
            </div>
          </dl>
        </div>

        <div className="species-signal">
          <div className="species-tabs" role="tablist" aria-label="Species signals">
            {speciesSignals.map((item, index) => (
              <button
                key={item.name}
                type="button"
                role="tab"
                aria-selected={speciesIndex === index}
                className={speciesIndex === index ? 'active' : ''}
                onClick={() => setSpeciesIndex(index)}
              >
                {item.name.split(' ').slice(-1)[0]}
              </button>
            ))}
          </div>
          <article>
            <p className="adventure-accent">Species Signal</p>
            <h3>{species.name}</h3>
            <p>{species.call}</p>
            <ul>
              <li>{species.habitat}</li>
              <li>{species.season}</li>
              <li>{species.rarity}</li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  )
}

import gsap from 'gsap'
import { useEffect, useRef, useState } from 'react'
import { habitatMetrics } from '../../data/features'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

function useCountUp(target: number, active: boolean, reduced: boolean) {
  const [value, setValue] = useState(reduced ? target : 0)

  useEffect(() => {
    if (!active) return
    if (reduced) {
      setValue(target)
      return
    }

    const state = { n: 0 }
    const tween = gsap.to(state, {
      n: target,
      duration: 1.4,
      ease: 'power2.out',
      onUpdate: () => setValue(Math.round(state.n)),
    })
    return () => {
      tween.kill()
    }
  }, [active, reduced, target])

  return value
}

export function HabitatPulse() {
  const ref = useRef<HTMLElement>(null)
  const [active, setActive] = useState(false)
  const reduced = usePrefersReducedMotion()
  const [pulse, setPulse] = useState(72)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setActive(true)
      },
      { threshold: 0.35 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!active || reduced) return
    const id = window.setInterval(() => {
      setPulse((prev) => {
        const next = prev + (Math.random() > 0.5 ? 1 : -1)
        return Math.min(88, Math.max(64, next))
      })
    }, 1800)
    return () => window.clearInterval(id)
  }, [active, reduced])

  return (
    <section className="feature-block habitat-pulse" ref={ref} aria-labelledby="habitat-pulse-title">
      <div className="feature-head">
        <p className="section-label">WildPath exclusive</p>
        <h2 id="habitat-pulse-title" className="section-title">
          Habitat Pulse
        </h2>
        <p className="section-lead">
          A living stewardship dashboard — not a static charity badge. Watch monitored habitat,
          trained guides, and funded trips move as a shared field pulse.
        </p>
      </div>

      <div className="pulse-layout">
        <div className="pulse-ring-wrap" aria-live="polite">
          <div
            className="pulse-ring"
            style={{ ['--pulse' as string]: `${pulse}%` }}
            role="img"
            aria-label={`Habitat pulse ${pulse} percent`}
          >
            <strong>{pulse}</strong>
            <span>field pulse</span>
          </div>
          <p>Live-feeling index of monitoring intensity across partner conservancies.</p>
        </div>

        <div className="pulse-metrics">
          {habitatMetrics.map((metric) => (
            <MetricCard key={metric.id} metric={metric} active={active} reduced={reduced} />
          ))}
        </div>
      </div>
    </section>
  )
}

function MetricCard({
  metric,
  active,
  reduced,
}: {
  metric: (typeof habitatMetrics)[number]
  active: boolean
  reduced: boolean
}) {
  const value = useCountUp(metric.value, active, reduced)
  return (
    <article className="pulse-metric">
      <strong>
        {value.toLocaleString()}
        <span>{metric.unit}</span>
      </strong>
      <p>{metric.label}</p>
    </article>
  )
}

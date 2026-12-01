import gsap from 'gsap'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { OptimizedImage } from '../components/OptimizedImage'
import { Reveal } from '../components/Reveal'
import { serviceCategories, services } from '../data/services'
import { usePageMeta } from '../hooks/usePageMeta'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { images } from '../lib/images'

export function ServicesPage() {
  usePageMeta(
    'Services',
    'Browse and book WildPath services: birding, hiking, motorbiking, tours, water days, and conservation.',
  )

  const [params, setParams] = useSearchParams()
  const initial = params.get('category')
  const startCategory =
    initial && serviceCategories.includes(initial as (typeof serviceCategories)[number])
      ? (initial as (typeof serviceCategories)[number])
      : 'All'
  const [category, setCategory] = useState<(typeof serviceCategories)[number]>(startCategory)
  const [query, setQuery] = useState('')
  const heroRef = useRef<HTMLElement>(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (category === 'All') setParams({}, { replace: true })
    else setParams({ category }, { replace: true })
  }, [category, setParams])

  useEffect(() => {
    const el = heroRef.current
    if (!el || reduced) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll('[data-svc-hero]'),
        { autoAlpha: 0, y: 24 },
        { autoAlpha: 1, y: 0, duration: 0.65, stagger: 0.08, ease: 'power3.out' },
      )
      gsap.fromTo(
        el.querySelector('.services-hero-media img'),
        { scale: 1.12 },
        { scale: 1, duration: 2.2, ease: 'power2.out' },
      )
    }, el)
    return () => ctx.revert()
  }, [reduced])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return services.filter((service) => {
      const catOk = category === 'All' || service.category === category
      const text = `${service.title} ${service.summary} ${service.category}`.toLowerCase()
      return catOk && (!q || text.includes(q))
    })
  }, [category, query])

  const counts = useMemo(() => {
    const map = Object.fromEntries(serviceCategories.map((c) => [c, 0])) as Record<string, number>
    map.All = services.length
    services.forEach((s) => {
      map[s.category] = (map[s.category] || 0) + 1
    })
    return map
  }, [])

  return (
    <div className="services-page">
      <section className="services-hero" ref={heroRef}>
        <div className="services-hero-media" aria-hidden="true">
          <OptimizedImage src={images.bird} alt="" width={1600} height={1000} priority sizes="100vw" />
          <div className="services-hero-veil" />
        </div>
        <div className="container services-hero-content">
          <p className="section-label" data-svc-hero>
            Services
          </p>
          <h1 data-svc-hero>
            Birding, hiking, motorbiking,
            <span> tours & wild water days.</span>
          </h1>
          <p data-svc-hero>
            Browse every bookable WildPath service — filter by type, open details, and request a
            booking in a few clear steps.
          </p>
          <div className="services-hero-actions" data-svc-hero>
            <a className="btn btn-primary" href="#service-catalog">
              Browse catalog
            </a>
            <Link className="btn btn-ghost" to="/contact">
              Ask for a custom mix
            </Link>
          </div>
          <div className="services-hero-stats" data-svc-hero>
            <div>
              <strong>{services.length}</strong>
              <span>bookable services</span>
            </div>
            <div>
              <strong>6</strong>
              <span>adventure categories</span>
            </div>
            <div>
              <strong>1</strong>
              <span>clear booking flow</span>
            </div>
          </div>
        </div>
      </section>

      <section className="page-section section-perf" id="service-catalog">
        <div className="container">
          <Reveal>
            <div className="service-toolbar elevated">
              <label className="service-search field">
                <span className="visually-hidden">Search services</span>
                <input
                  type="search"
                  placeholder="Search birding, hiking, tours..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </label>
              <div className="service-filters" role="group" aria-label="Service categories">
                {serviceCategories.map((item) => (
                  <button
                    key={item}
                    type="button"
                    className={`filter-chip${category === item ? ' active' : ''}`}
                    aria-pressed={category === item}
                    onClick={() => setCategory(item)}
                  >
                    {item}
                    <em>{counts[item] ?? 0}</em>
                  </button>
                ))}
              </div>
            </div>
          </Reveal>

          <p className="service-count" aria-live="polite">
            Showing <strong>{filtered.length}</strong> service{filtered.length === 1 ? '' : 's'}
            {category !== 'All' ? ` in ${category}` : ''}
          </p>

          <div className="service-grid fancy">
            {filtered.map((service, index) => (
              <Reveal key={service.id} delay={Math.min(index, 5) * 0.05}>
                <article className="service-card fancy">
                  <Link to={`/services/${service.id}`} className="service-card-media">
                    <OptimizedImage src={service.image} alt="" width={900} height={600} />
                    <span className="service-badge">{service.category}</span>
                    <span className="service-hover-cue">Open</span>
                  </Link>
                  <div className="service-card-body">
                    <h2>
                      <Link to={`/services/${service.id}`}>{service.title}</Link>
                    </h2>
                    <p>{service.summary}</p>
                    <div className="service-card-meta">
                      <span>{service.duration}</span>
                      <span>
                        From {service.currency} {service.priceFrom}
                      </span>
                    </div>
                    <div className="service-card-actions">
                      <Link className="btn btn-dark" to={`/services/${service.id}#book`}>
                        View & book
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {filtered.length === 0 ? (
            <p className="service-empty">No services match that filter. Try another category.</p>
          ) : null}
        </div>
      </section>
    </div>
  )
}

import gsap from 'gsap'
import { ArrowUpRight } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { OptimizedImage } from '../components/OptimizedImage'
import { Reveal } from '../components/Reveal'
import { articles } from '../data/articles'
import { usePageMeta } from '../hooks/usePageMeta'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

const categories = ['All', ...Array.from(new Set(articles.map((a) => a.category)))]

function formatDate(value: string) {
  return new Date(value).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export function ArticlesPage() {
  usePageMeta(
    'Articles',
    'Field notes on birding, dual-sport ethics, hiking, papyrus care, and conservation-funded tourism.',
  )

  const [category, setCategory] = useState('All')
  const heroRef = useRef<HTMLElement>(null)
  const reduced = usePrefersReducedMotion()

  const filtered = useMemo(
    () => (category === 'All' ? articles : articles.filter((a) => a.category === category)),
    [category],
  )

  const featured = filtered[0] ?? articles[0]

  useEffect(() => {
    const el = heroRef.current
    if (!el) return
    const nodes = el.querySelectorAll<HTMLElement>('[data-articles-hero]')
    const media = el.querySelector<HTMLElement>('.articles-hero-media img')

    if (reduced) {
      gsap.set(nodes, { clearProps: 'all' })
      if (media) gsap.set(media, { clearProps: 'all' })
      return
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        nodes,
        { autoAlpha: 0, y: 24 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power3.out',
          overwrite: true,
          onComplete: () => gsap.set(nodes, { clearProps: 'transform,opacity,visibility' }),
        },
      )
      if (media) {
        gsap.fromTo(
          media,
          { scale: 1.12 },
          { scale: 1, duration: 2.2, ease: 'power2.out', overwrite: true },
        )
      }
    }, el)

    const failsafe = window.setTimeout(() => {
      gsap.set(nodes, { autoAlpha: 1, y: 0, clearProps: 'transform' })
    }, 1200)

    return () => {
      window.clearTimeout(failsafe)
      ctx.revert()
    }
  }, [reduced, featured.id])

  return (
    <div className="articles-system">
      <section className="articles-hero" ref={heroRef}>
        <div className="articles-hero-media" aria-hidden="true">
          <OptimizedImage src={featured.image} alt="" width={1600} height={1000} priority sizes="100vw" />
          <div className="articles-hero-veil" />
        </div>

        <div className="container articles-hero-grid">
          <div className="articles-hero-copy">
            <p className="section-label" data-articles-hero>
              Field Notes
            </p>
            <h1 data-articles-hero>
              Articles from the trail
              <span> and the shoreline.</span>
            </h1>
            <p data-articles-hero>
              Clear field writing on birding windows, dual-sport ethics, ridge pacing, papyrus care,
              and tourism that funds habitats.
            </p>
            <div className="articles-hero-actions" data-articles-hero>
              <a className="btn btn-primary" href="#articles-grid">
                Browse articles
              </a>
              <Link className="btn btn-ghost" to="/services">
                Book a related service
              </Link>
            </div>
          </div>

          <Link to={`/articles/${featured.id}`} className="articles-hero-feature" data-articles-hero>
            <span className="articles-pill">{featured.category}</span>
            <strong>{featured.title}</strong>
            <em>
              {featured.readMinutes} min · {formatDate(featured.date)}
            </em>
            <span className="articles-hero-cta">
              Read featured
              <ArrowUpRight size={16} aria-hidden="true" />
            </span>
          </Link>
        </div>
      </section>

      <section className="page-section articles-page" id="articles-grid">
        <div className="container">
          <Reveal>
            <div className="articles-toolbar">
              <div>
                <p className="section-label">Library</p>
                <h2 className="section-title">Choose a trail of reading.</h2>
              </div>
              <div className="articles-filters" role="group" aria-label="Article categories">
                {categories.map((item) => (
                  <button
                    key={item}
                    type="button"
                    className={`filter-chip${category === item ? ' active' : ''}`}
                    aria-pressed={category === item}
                    onClick={() => setCategory(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>

          <p className="service-count" aria-live="polite">
            Showing <strong>{filtered.length}</strong> article{filtered.length === 1 ? '' : 's'}
            {category !== 'All' ? ` in ${category}` : ''}
          </p>

          <div className="articles-grid enhanced">
            {filtered.map((article, index) => (
              <Reveal key={article.id} delay={Math.min(index, 5) * 0.05}>
                <article className="article-card enhanced">
                  <Link to={`/articles/${article.id}`} className="article-card-media">
                    <OptimizedImage src={article.image} alt="" width={900} height={600} />
                    <span className="articles-pill on-media">{article.category}</span>
                  </Link>
                  <div className="article-card-body">
                    <h3>
                      <Link to={`/articles/${article.id}`}>{article.title}</Link>
                    </h3>
                    <p>{article.excerpt}</p>
                    <div className="article-card-foot">
                      <span>
                        {article.readMinutes} min · {formatDate(article.date)}
                      </span>
                      <Link to={`/articles/${article.id}`} className="text-link">
                        Read
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {filtered.length === 0 ? (
            <p className="articles-note">No articles in this category yet.</p>
          ) : null}
        </div>
      </section>
    </div>
  )
}

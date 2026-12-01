import gsap from 'gsap'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { useEffect, useMemo, useRef } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { OptimizedImage } from '../components/OptimizedImage'
import { Reveal } from '../components/Reveal'
import { articles, getArticleById } from '../data/articles'
import { usePageMeta } from '../hooks/usePageMeta'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

const categoryServiceMap: Record<string, string> = {
  Birding: '/services?category=Birding',
  Motorbiking: '/services?category=Motorbiking',
  Hiking: '/services?category=Hiking',
  Water: '/services?category=Water',
  Conservation: '/services?category=Conservation',
  Tours: '/services?category=Tours',
}

function formatDate(value: string) {
  return new Date(value).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export function ArticleDetailPage() {
  const { articleId = '' } = useParams()
  const article = getArticleById(articleId)
  const progressRef = useRef<HTMLDivElement>(null)
  const heroRef = useRef<HTMLElement>(null)
  const reduced = usePrefersReducedMotion()

  usePageMeta(
    article?.title ?? 'Article',
    article?.excerpt ?? 'WildPath Eco-Ventures field notes and trail stories.',
  )

  const more = useMemo(
    () => articles.filter((item) => item.id !== article?.id).slice(0, 3),
    [article?.id],
  )

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement
      const max = doc.scrollHeight - window.innerHeight
      const value = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0
      if (progressRef.current) progressRef.current.style.width = `${value}%`
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [articleId])

  useEffect(() => {
    const el = heroRef.current
    if (!el || !article) return
    const nodes = el.querySelectorAll<HTMLElement>('[data-article-hero]')
    const media = el.querySelector<HTMLElement>('.article-story-hero-media img')

    if (reduced) {
      gsap.set(nodes, { clearProps: 'all' })
      if (media) gsap.set(media, { clearProps: 'all' })
      return
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        nodes,
        { autoAlpha: 0, y: 22 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power3.out',
          overwrite: true,
          onComplete: () => gsap.set(nodes, { clearProps: 'transform,opacity,visibility' }),
        },
      )
      if (media) {
        gsap.fromTo(
          media,
          { scale: 1.1 },
          { scale: 1, duration: 2.1, ease: 'power2.out', overwrite: true },
        )
      }
    }, el)

    // Failsafe: never leave hero copy stuck mid-tween after route changes.
    const failsafe = window.setTimeout(() => {
      gsap.set(nodes, { autoAlpha: 1, y: 0, clearProps: 'transform' })
    }, 1200)

    return () => {
      window.clearTimeout(failsafe)
      ctx.revert()
    }
  }, [article, reduced, articleId])

  if (!article) return <Navigate to="/articles" replace />

  const serviceLink = categoryServiceMap[article.category] ?? '/services'

  return (
    <div className="article-story">
      <div className="article-progress" aria-hidden="true">
        <div ref={progressRef} />
      </div>

      <section className="article-story-hero" ref={heroRef}>
        <div className="article-story-hero-media" aria-hidden="true">
          <OptimizedImage src={article.image} alt="" width={1600} height={1000} priority sizes="100vw" />
          <div className="article-story-veil" />
        </div>

        <div className="container article-story-hero-content">
          <Link to="/articles" className="article-back" data-article-hero>
            <ArrowLeft size={16} aria-hidden="true" />
            All articles
          </Link>
          <p className="articles-pill" data-article-hero>
            {article.category}
          </p>
          <h1 data-article-hero>{article.title}</h1>
          <p className="article-story-excerpt" data-article-hero>
            {article.excerpt}
          </p>
          <p className="article-meta light" data-article-hero>
            {article.readMinutes} min read · {formatDate(article.date)}
          </p>
        </div>
      </section>

      <article className="article-detail page-section">
        <div className="container">
          <div className="article-detail-layout">
            <div className="article-body elegant">
              {article.body.map((paragraph, index) => (
                <p key={`${article.id}-${index}`}>{paragraph}</p>
              ))}
            </div>

            <aside className="article-action-card">
              <p className="section-label">Continue the path</p>
              <h2>Turn this note into a booked day.</h2>
              <p>
                Explore {article.category.toLowerCase()} services, or send a field note to our desk
                with dates and group size.
              </p>
              <div className="article-detail-cta">
                <Link className="btn btn-dark" to={serviceLink}>
                  Browse {article.category}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
                <Link className="btn btn-primary" to="/contact">
                  Plan this kind of day
                </Link>
              </div>
            </aside>
          </div>

          <div className="article-more">
            <Reveal>
              <p className="section-label">Keep reading</p>
              <h2 className="section-title">More field notes</h2>
            </Reveal>
            <div className="articles-grid enhanced">
              {more.map((item, index) => (
                <Reveal key={item.id} delay={0.04 * index}>
                  <article className="article-card enhanced">
                    <Link to={`/articles/${item.id}`} className="article-card-media">
                      <OptimizedImage src={item.image} alt="" width={700} height={460} />
                      <span className="articles-pill on-media">{item.category}</span>
                    </Link>
                    <div className="article-card-body">
                      <h3>
                        <Link to={`/articles/${item.id}`}>{item.title}</Link>
                      </h3>
                      <div className="article-card-foot">
                        <span>
                          {item.readMinutes} min · {formatDate(item.date)}
                        </span>
                        <Link to={`/articles/${item.id}`} className="text-link">
                          Read
                        </Link>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </article>
    </div>
  )
}

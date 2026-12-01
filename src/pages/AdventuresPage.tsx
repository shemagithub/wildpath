import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { PathWeaver } from '../components/features/PathWeaver'
import { OptimizedImage } from '../components/OptimizedImage'
import { Reveal } from '../components/Reveal'
import { adventures } from '../data/content'
import { usePageMeta } from '../hooks/usePageMeta'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { images } from '../lib/images'

gsap.registerPlugin(ScrollTrigger)

const adventureBookMap: Record<string, string> = {
  birding: '/services?category=Birding',
  'east-africa': '/services?category=Birding',
  motorbike: '/services?category=Motorbiking',
  hiking: '/services?category=Hiking',
  water: '/services?category=Water',
}

export function AdventuresPage() {
  usePageMeta(
    'Adventures',
    'Explore WildPath adventures: birding, motorbiking, hiking, and water routes with Path Weaver.',
  )

  const stageRef = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const stage = stageRef.current
    if (!stage || reduced) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        stage.querySelectorAll('[data-adv-hero]'),
        { autoAlpha: 0, y: 28 },
        { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out' },
      )

      gsap.fromTo(
        stage.querySelector('.adv-hero-visual img'),
        { scale: 1.14, yPercent: 6 },
        { scale: 1, yPercent: 0, duration: 2.6, ease: 'power2.out' },
      )

      stage.querySelectorAll<HTMLElement>('.adv-chapter').forEach((chapter) => {
        const media = chapter.querySelector('.adv-chapter-media')
        const copy = chapter.querySelector('.adv-chapter-copy')
        const glow = chapter.querySelector('.adv-chapter-glow')

        gsap.fromTo(
          media,
          { clipPath: 'inset(12% 8% 12% 8% round 1.5rem)', scale: 1.06 },
          {
            clipPath: 'inset(0% 0% 0% 0% round 1.5rem)',
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: chapter,
              start: 'top 80%',
              end: 'top 35%',
              scrub: 0.45,
            },
          },
        )

        gsap.fromTo(
          copy,
          { autoAlpha: 0, y: 40 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: chapter,
              start: 'top 72%',
              once: true,
            },
          },
        )

        if (glow) {
          gsap.to(glow, {
            opacity: 0.55,
            xPercent: 8,
            ease: 'none',
            scrollTrigger: {
              trigger: chapter,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          })
        }
      })
    }, stage)

    return () => ctx.revert()
  }, [reduced])

  return (
    <div className="adventures-page" ref={stageRef}>
      <section className="adv-hero">
        <div className="adv-hero-visual" aria-hidden="true">
          <OptimizedImage
            src={images.hero}
            alt=""
            width={1600}
            height={1000}
            priority
            sizes="100vw"
          />
          <div className="adv-hero-veil" />
          <div className="adv-orbit" />
        </div>

        <div className="container adv-hero-grid">
          <div className="adv-hero-copy">
            <p className="section-label adv-kicker" data-adv-hero>
              Adventures
            </p>
            <h1 data-adv-hero>
              Routes for wings, wheels,
              <span> ridges, and water.</span>
            </h1>
            <p data-adv-hero>
              Motorbiking, hiking, paddling, and bird-led days — designed as connected chapters,
              not disconnected tour packages.
            </p>
            <div className="adv-hero-actions" data-adv-hero>
              <a className="btn btn-primary" href="#path-weaver-title">
                Open Path Weaver
              </a>
              <Link className="btn btn-ghost" to="/services">
                Book a service
              </Link>
            </div>
          </div>

          <aside className="adv-hero-rail" data-adv-hero>
            {adventures.map((item, index) => (
              <a key={item.id} href={`#chapter-${item.id}`} className="adv-rail-link">
                <span>{String(index + 1).padStart(2, '0')}</span>
                {item.accent}
              </a>
            ))}
          </aside>
        </div>
      </section>

      <nav className="adv-sticky-nav" aria-label="Adventure chapters">
        <div className="container adv-sticky-inner">
          {adventures.map((item) => (
            <a key={item.id} href={`#chapter-${item.id}`}>
              {item.accent}
            </a>
          ))}
        </div>
      </nav>

      <section className="adv-chapters">
        {adventures.map((item, index) => (
          <article
            key={item.id}
            id={`chapter-${item.id}`}
            className={`adv-chapter${index % 2 ? ' mirror' : ''}`}
          >
            <div className="adv-chapter-glow" aria-hidden="true" />
            <div className="container adv-chapter-grid">
              <div className="adv-chapter-media">
                <OptimizedImage src={item.image} alt="" width={1200} height={800} />
                <span className="adv-chapter-index">{String(index + 1).padStart(2, '0')}</span>
              </div>
              <div className="adv-chapter-copy">
                <p className="adventure-accent">{item.accent}</p>
                <h2>{item.title}</h2>
                <p>{item.summary}</p>
                <p>{item.detail}</p>
                <div className="adv-chapter-actions">
                  <Link className="btn btn-dark" to={adventureBookMap[item.id] ?? '/services'}>
                    Book related services
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                  <Link className="text-link" to="/articles">
                    Read field notes
                  </Link>
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>

      <div className="container page-section">
        <Reveal>
          <PathWeaver />
        </Reveal>
      </div>
    </div>
  )
}

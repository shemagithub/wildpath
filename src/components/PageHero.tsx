import gsap from 'gsap'
import { useEffect, useRef, type ReactNode } from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { OptimizedImage } from './OptimizedImage'

type PageHeroProps = {
  eyebrow: string
  title: string
  lead: string
  image: string
  children?: ReactNode
}

export function PageHero({ eyebrow, title, lead, image, children }: PageHeroProps) {
  const ref = useRef<HTMLElement>(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const el = ref.current
    if (!el || reduced) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll('[data-hero-anim]'),
        { autoAlpha: 0, y: 22 },
        { autoAlpha: 1, y: 0, duration: 0.55, stagger: 0.08, ease: 'power2.out' },
      )
      gsap.fromTo(
        el.querySelector('.page-hero-media img'),
        { scale: 1.08 },
        { scale: 1, duration: 2.4, ease: 'power2.out' },
      )
    }, el)

    return () => ctx.revert()
  }, [reduced, title])

  return (
    <section className="page-hero" ref={ref}>
      <div className="page-hero-media" aria-hidden="true">
        <OptimizedImage src={image} alt="" width={1600} height={900} priority sizes="100vw" />
        <div className="page-hero-veil" />
      </div>
      <div className="container page-hero-content">
        <p className="section-label page-hero-label" data-hero-anim>
          {eyebrow}
        </p>
        <h1 className="page-hero-title" data-hero-anim>
          {title}
        </h1>
        <p className="page-hero-lead" data-hero-anim>
          {lead}
        </p>
        {children ? (
          <div className="page-hero-actions" data-hero-anim>
            {children}
          </div>
        ) : null}
      </div>
    </section>
  )
}

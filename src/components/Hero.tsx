import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowDownRight } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { company } from '../data/content'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { images } from '../lib/images'
import { BrandLogo } from './BrandLogo'

gsap.registerPlugin(ScrollTrigger)

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const imageRef = useRef<HTMLImageElement>(null)
  const copyRef = useRef<HTMLParagraphElement>(null)
  const actionsRef = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const section = sectionRef.current
    const image = imageRef.current
    const copy = copyRef.current
    const actions = actionsRef.current
    if (!section || !image || !copy || !actions) return

    if (reduced) {
      gsap.set([image, copy, actions], { clearProps: 'all' })
      return
    }

    const ctx = gsap.context(() => {
      gsap.set(image, { scale: 1.08, force3D: true })
      gsap.to(image, {
        scale: 1.03,
        duration: 3.2,
        ease: 'power2.out',
      })

      gsap.fromTo(
        copy,
        { autoAlpha: 0, y: 18 },
        { autoAlpha: 1, y: 0, duration: 0.55, delay: 0.12, ease: 'power3.out' },
      )

      gsap.fromTo(
        actions,
        { autoAlpha: 0, y: 14 },
        { autoAlpha: 1, y: 0, duration: 0.5, delay: 0.2, ease: 'power3.out' },
      )

      gsap.to(image, {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.35,
        },
      })
    }, section)

    return () => ctx.revert()
  }, [reduced])

  return (
    <section className="hero" id="top" ref={sectionRef} aria-labelledby="hero-brand">
      <div className="hero-media" aria-hidden="true">
        <img
          ref={imageRef}
          src={images.hero}
          srcSet={images.heroSrcSet}
          sizes="100vw"
          alt=""
          width={1600}
          height={1067}
          fetchPriority="high"
          decoding="async"
        />
        <div className="hero-veil" />
      </div>

      <div className="hero-content">
        <h1 id="hero-brand" className="visually-hidden">
          {company.fullName}
        </h1>

        <BrandLogo variant="light" size="hero" animated />

        <p ref={copyRef} className="hero-copy" style={reduced ? undefined : { opacity: 0 }}>
          Bird watching, conservation journeys, motorbiking, hiking, and water adventures across
          East Africa — guided with care for wild places.
        </p>

        <div
          ref={actionsRef}
          className="hero-actions"
          style={reduced ? undefined : { opacity: 0 }}
        >
          <Link className="btn btn-primary" to="/services">
            Browse & book services
            <ArrowDownRight size={18} aria-hidden="true" />
          </Link>
          <Link className="btn btn-ghost" to="/conservation">
            Our conservation path
          </Link>
        </div>
      </div>

      <div className="hero-scroll" aria-hidden="true">
        <span className="hero-scroll-line" />
        Scroll
      </div>
    </section>
  )
}

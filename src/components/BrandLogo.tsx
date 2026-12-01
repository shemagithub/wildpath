import gsap from 'gsap'
import { useEffect, useRef } from 'react'
import { company } from '../data/content'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

type BrandLogoProps = {
  variant?: 'light' | 'dark'
  size?: 'nav' | 'hero' | 'footer'
  animated?: boolean
  className?: string
}

const sizeClass = {
  nav: 'brand-logo brand-logo-nav',
  hero: 'brand-logo brand-logo-hero',
  footer: 'brand-logo brand-logo-footer',
} as const

export function BrandLogo({
  variant = 'light',
  size = 'nav',
  animated = false,
  className = '',
}: BrandLogoProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const reduced = usePrefersReducedMotion()
  const classes = `${sizeClass[size]} brand-logo-${variant} ${className}`.trim()

  useEffect(() => {
    if (!animated || reduced || size === 'nav') return
    const el = ref.current
    if (!el) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { autoAlpha: 0, y: 18 },
        { autoAlpha: 1, y: 0, duration: 0.55, ease: 'power2.out', force3D: true },
      )
    }, el)

    return () => ctx.revert()
  }, [animated, reduced, size])

  if (size === 'nav') {
    return (
      <span className={classes}>
        <img
          src="/logo-mark.png"
          alt=""
          className="brand-logo-mark"
          width={64}
          height={64}
          decoding="async"
        />
        <span className="brand-logo-wordmark" aria-hidden="true">
          <span className="brand-logo-name">{company.name}</span>
          <span className="brand-logo-tag">Eco-Ventures</span>
        </span>
        <span className="visually-hidden">{company.fullName}</span>
      </span>
    )
  }

  const src = variant === 'light' ? '/logo-light.png' : '/logo-dark.png'

  return (
    <span ref={ref} className={classes} style={animated && !reduced ? { opacity: 0 } : undefined}>
      <img
        src={src}
        alt={company.fullName}
        className="brand-logo-img"
        width={640}
        height={343}
        decoding="async"
      />
    </span>
  )
}

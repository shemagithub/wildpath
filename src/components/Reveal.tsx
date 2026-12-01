import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect, useRef, type ReactNode } from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

gsap.registerPlugin(ScrollTrigger)

type RevealProps = {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
}

export function Reveal({ children, className, delay = 0, y = 28 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (reduced) {
      gsap.set(el, { clearProps: 'all' })
      return
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { autoAlpha: 0, y },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.55,
          delay,
          ease: 'power2.out',
          force3D: true,
          overwrite: true,
          scrollTrigger: {
            trigger: el,
            start: 'top 92%',
            once: true,
            fastScrollEnd: true,
          },
          onComplete: () => gsap.set(el, { clearProps: 'transform,opacity,visibility' }),
        },
      )
    }, el)

    // If ScrollTrigger never fires (route change / Lenis lag), still reveal content.
    const failsafe = window.setTimeout(() => {
      const opacity = Number.parseFloat(getComputedStyle(el).opacity || '1')
      if (opacity < 0.95) {
        gsap.to(el, {
          autoAlpha: 1,
          y: 0,
          duration: 0.35,
          overwrite: true,
          onComplete: () => gsap.set(el, { clearProps: 'transform,opacity,visibility' }),
        })
      }
    }, 1400 + delay * 1000)

    return () => {
      window.clearTimeout(failsafe)
      ctx.revert()
    }
  }, [delay, reduced, y])

  return (
    <div ref={ref} className={className} style={reduced ? undefined : { opacity: 0 }}>
      {children}
    </div>
  )
}

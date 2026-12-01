import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { useEffect, type ReactNode } from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

gsap.registerPlugin(ScrollTrigger)
ScrollTrigger.config({ ignoreMobileResize: true })

declare global {
  interface Window {
    __wildpathLenis?: Lenis
  }
}

type SmoothScrollProps = {
  children: ReactNode
}

export function SmoothScroll({ children }: SmoothScrollProps) {
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (reduced) {
      document.documentElement.classList.remove('lenis')
      return
    }

    const lenis = new Lenis({
      duration: 0.72,
      easing: (t) => 1 - Math.pow(1 - t, 3),
      smoothWheel: true,
      touchMultiplier: 1.2,
      syncTouch: false,
    })
    lenis.on('scroll', ScrollTrigger.update)
    window.__wildpathLenis = lenis

    const tick = (time: number) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(500, 33)

    document.documentElement.classList.add('lenis')

    const onAnchorClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null
      if (!anchor) return
      // Ignore React Router links that only look like hashes inside full paths.
      const hrefAttr = anchor.getAttribute('href')
      if (!hrefAttr || !hrefAttr.startsWith('#') || hrefAttr === '#') return

      const el = document.querySelector(hrefAttr)
      if (!el) return

      event.preventDefault()
      lenis.scrollTo(el as HTMLElement, { offset: -72, duration: 0.85 })
    }

    document.addEventListener('click', onAnchorClick)

    return () => {
      document.removeEventListener('click', onAnchorClick)
      gsap.ticker.remove(tick)
      if (window.__wildpathLenis === lenis) window.__wildpathLenis = undefined
      lenis.destroy()
      document.documentElement.classList.remove('lenis')
    }
  }, [reduced])

  return children
}

import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { BackToTop } from './BackToTop'
import { BookingTray } from './BookingTray'
import { ErrorBoundary } from './ErrorBoundary'
import { FieldTools } from './FieldTools'
import { Footer } from './Footer'
import { Navbar } from './Navbar'
import { SmoothScroll } from './SmoothScroll'
import { TrailWhisper } from './features/TrailWhisper'

function scrollToHash(hash: string) {
  if (!hash || hash === '#') return
  const el = document.querySelector(hash)
  if (!el) return
  const lenis = window.__wildpathLenis
  if (lenis) {
    lenis.scrollTo(el as HTMLElement, { offset: -88, duration: 0.85 })
    return
  }
  const top = el.getBoundingClientRect().top + window.scrollY - 88
  window.scrollTo({ top, behavior: 'smooth' })
}

export function Layout() {
  const location = useLocation()

  useEffect(() => {
    if (location.hash) {
      const t = window.setTimeout(() => {
        scrollToHash(location.hash)
        ScrollTrigger.refresh()
      }, 120)
      return () => window.clearTimeout(t)
    }

    const lenis = window.__wildpathLenis
    if (lenis) lenis.scrollTo(0, { immediate: true })
    else window.scrollTo(0, 0)
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 60)
    return () => window.clearTimeout(t)
  }, [location.pathname, location.hash])

  return (
    <SmoothScroll>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navbar />
      <FieldTools />
      <ErrorBoundary>
        <main id="main" className="page-shell" key={location.pathname}>
          <Outlet />
        </main>
      </ErrorBoundary>
      <Footer />
      <TrailWhisper />
      <BookingTray />
      <BackToTop />
    </SmoothScroll>
  )
}

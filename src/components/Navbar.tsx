import gsap from 'gsap'
import { Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { company, navLinks } from '../data/content'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { BrandLogo } from './BrandLogo'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const mobileRef = useRef<HTMLElement>(null)
  const reduced = usePrefersReducedMotion()
  const location = useLocation()

  // Service detail starts on a light canvas — keep nav solid from the top.
  const needsSolidNav = /^\/services\/.+/.test(location.pathname)

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        setScrolled(window.scrollY > 24)
        ticking = false
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    const menu = mobileRef.current
    if (!menu || !open || reduced) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        menu,
        { autoAlpha: 0, y: -10 },
        { autoAlpha: 1, y: 0, duration: 0.28, ease: 'power2.out' },
      )
      gsap.fromTo(
        menu.querySelectorAll('a'),
        { autoAlpha: 0, y: 8 },
        { autoAlpha: 1, y: 0, duration: 0.3, stagger: 0.04, delay: 0.05, ease: 'power2.out' },
      )
    }, menu)

    return () => ctx.revert()
  }, [open, reduced])

  return (
    <header
      className={`nav${scrolled || open || needsSolidNav ? ' scrolled' : ''}${needsSolidNav ? ' nav-solid' : ''}`}
    >
      <div className="nav-inner">
        <Link to="/" className="brand" aria-label={`${company.fullName} home`} onClick={() => setOpen(false)}>
          <BrandLogo variant="light" size="nav" />
        </Link>

        <nav className="nav-links" aria-label="Primary">
          {navLinks.map((link) => (
            <NavLink
              key={link.href}
              to={link.href}
              className={({ isActive }) => (isActive ? 'active' : undefined)}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <Link className="btn btn-primary nav-cta" to="/contact">
          Plan a journey
        </Link>

        <button
          className="nav-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      <nav
        id="mobile-nav"
        ref={mobileRef}
        className={`nav-mobile${open ? ' open' : ''}`}
        aria-label="Mobile"
        hidden={!open}
      >
        {navLinks.map((link) => (
          <NavLink key={link.href} to={link.href} onClick={() => setOpen(false)}>
            {link.label}
          </NavLink>
        ))}
        <Link className="btn btn-primary" to="/contact" onClick={() => setOpen(false)}>
          Plan a journey
        </Link>
      </nav>
    </header>
  )
}

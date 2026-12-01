import { Link } from 'react-router-dom'
import { company, navLinks } from '../data/content'
import { services } from '../data/services'
import { BrandLogo } from './BrandLogo'

export function Footer() {
  const year = new Date().getFullYear()
  const topServices = services.slice(0, 5)

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand-col">
          <Link to="/" className="footer-brand-link" aria-label={`${company.fullName} home`}>
            <BrandLogo variant="light" size="footer" />
          </Link>
          <p className="footer-blurb">
            Birding, hiking, motorbiking, tours, and water adventures across East Africa — guided
            with habitat care.
          </p>
          <p className="footer-contact">
            <a href={`mailto:${company.email}`}>{company.email}</a>
            <span>{company.location}</span>
          </p>
        </div>

        <div>
          <h2>Explore</h2>
          <nav className="footer-col-links" aria-label="Footer explore">
            <Link to="/">Home</Link>
            {navLinks.map((link) => (
              <Link key={link.href} to={link.href}>
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div>
          <h2>Book next</h2>
          <nav className="footer-col-links" aria-label="Footer services">
            {topServices.map((service) => (
              <Link key={service.id} to={`/services/${service.id}`}>
                {service.title}
              </Link>
            ))}
            <Link to="/services">All services</Link>
          </nav>
        </div>

        <div>
          <h2>Field tools</h2>
          <nav className="footer-col-links" aria-label="Footer tools">
            <Link to="/adventures#path-weaver-title">Path Weaver</Link>
            <Link to="/birding#dawn-index-title">Dawn Index</Link>
            <Link to="/conservation#habitat-pulse-title">Habitat Pulse</Link>
            <Link to="/articles">Articles</Link>
            <Link to="/contact">Contact desk</Link>
          </nav>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>
          © {year} {company.fullName}. All rights reserved.
        </p>
        <p>Clear booking · Living tools · East Africa routes</p>
      </div>
    </footer>
  )
}

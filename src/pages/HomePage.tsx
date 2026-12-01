import { Link } from 'react-router-dom'
import { About } from '../components/About'
import { Hero } from '../components/Hero'
import { OptimizedImage } from '../components/OptimizedImage'
import { Reveal } from '../components/Reveal'
import { serviceCategories, services } from '../data/services'
import { usePageMeta } from '../hooks/usePageMeta'

const featured = services.filter((s) =>
  ['dawn-birding-walk', 'highland-ridge-hike', 'dual-sport-traverse', 'rift-lakes-tour', 'papyrus-paddle', 'custom-mixed-safari'].includes(
    s.id,
  ),
)

export function HomePage() {
  usePageMeta(
    'WildPath Eco-Ventures | East Africa Eco Adventures',
    'Book birding, hiking, motorbiking, tours, and water adventures across East Africa with WildPath Eco-Ventures.',
  )

  return (
    <>
      <Hero />
      <About />

      <section className="home-services section-perf" aria-labelledby="home-services-title">
        <div className="container">
          <Reveal>
            <p className="section-label">Bookable services</p>
            <h2 id="home-services-title" className="section-title">
              Birding, hiking, motorbiking, tours & more.
            </h2>
            <p className="section-lead">
              Clients can browse every service, open full details, and request a booking online —
              clearly and in one flow.
            </p>
            <div className="home-cat-row" aria-label="Service categories">
              {serviceCategories
                .filter((c) => c !== 'All')
                .map((cat) => (
                  <Link key={cat} className="filter-chip" to={`/services?category=${encodeURIComponent(cat)}`}>
                    {cat}
                  </Link>
                ))}
            </div>
          </Reveal>

          <div className="service-grid home-service-grid">
            {featured.map((service, index) => (
              <Reveal key={service.id} delay={0.04 * index}>
                <article className="service-card">
                  <Link to={`/services/${service.id}`} className="service-card-media">
                    <OptimizedImage src={service.image} alt="" width={900} height={600} />
                    <span className="service-badge">{service.category}</span>
                  </Link>
                  <div className="service-card-body">
                    <h3>
                      <Link to={`/services/${service.id}`}>{service.title}</Link>
                    </h3>
                    <p>{service.summary}</p>
                    <div className="service-card-meta">
                      <span>{service.duration}</span>
                      <span>
                        From {service.currency} {service.priceFrom}
                      </span>
                    </div>
                    <Link className="btn btn-dark" to={`/services/${service.id}#book`}>
                      Book now
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="home-services-cta">
              <Link className="btn btn-primary" to="/services">
                View all services
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}

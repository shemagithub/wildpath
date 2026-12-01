import { Link, Navigate, useParams } from 'react-router-dom'
import { BookingForm } from '../components/BookingForm'
import { OptimizedImage } from '../components/OptimizedImage'
import { Reveal } from '../components/Reveal'
import { getRelatedServices, getServiceById } from '../data/services'
import { usePageMeta } from '../hooks/usePageMeta'

export function ServiceDetailPage() {
  const { serviceId = '' } = useParams()
  const service = getServiceById(serviceId)

  usePageMeta(
    service?.title ?? 'Service',
    service
      ? `${service.summary} Book from ${service.currency} ${service.priceFrom}.`
      : 'Browse WildPath Eco-Ventures bookable services.',
  )

  if (!service) {
    return <Navigate to="/services" replace />
  }

  const related = getRelatedServices(service)

  return (
    <section className="service-detail page-section">
      <div className="container service-detail-grid">
        <Reveal>
          <nav className="service-breadcrumb" aria-label="Breadcrumb">
            <Link to="/services">Services</Link>
            <span>/</span>
            <span>{service.category}</span>
          </nav>

          <p className="adventure-accent">{service.category}</p>
          <h1 className="section-title">{service.title}</h1>
          <p className="section-lead">{service.summary}</p>

          <div className="service-detail-media">
            <OptimizedImage
              src={service.image}
              alt=""
              width={1200}
              height={800}
              priority
              sizes="(max-width: 900px) 100vw, 60vw"
            />
          </div>

          <p className="service-detail-copy">{service.detail}</p>

          <dl className="service-facts">
            <div>
              <dt>Duration</dt>
              <dd>{service.duration}</dd>
            </div>
            <div>
              <dt>Group size</dt>
              <dd>{service.group}</dd>
            </div>
            <div>
              <dt>From</dt>
              <dd>
                {service.currency} {service.priceFrom}
              </dd>
            </div>
          </dl>

          <div className="service-includes">
            <h2>What’s included</h2>
            <ul>
              {service.includes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="booking-panel" id="book">
            <BookingForm service={service} />
          </div>
        </Reveal>
      </div>

      {related.length > 0 ? (
        <div className="container related-services">
          <Reveal>
            <p className="section-label">Related adventures</p>
            <h2 className="section-title">Clients often combine these</h2>
          </Reveal>
          <div className="related-grid">
            {related.map((item) => (
              <Reveal key={item.id}>
                <Link to={`/services/${item.id}`} className="related-card">
                  <OptimizedImage src={item.image} alt="" width={640} height={420} />
                  <div>
                    <span>{item.category}</span>
                    <strong>{item.title}</strong>
                    <p>
                      From {item.currency} {item.priceFrom}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      ) : null}
    </section>
  )
}

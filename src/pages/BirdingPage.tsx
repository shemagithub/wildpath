import { Link } from 'react-router-dom'
import { DawnIndex } from '../components/features/DawnIndex'
import { OptimizedImage } from '../components/OptimizedImage'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { adventures, destinations } from '../data/content'
import { usePageMeta } from '../hooks/usePageMeta'

export function BirdingPage() {
  usePageMeta(
    'Birding East Africa',
    'Plan East Africa birding with Dawn Index chorus windows, corridors, and bookable birding services.',
  )

  return (
    <>
      <PageHero
        eyebrow="Birding East Africa"
        title="Read the morning before the first call."
        lead="Corridors, seasons, and species signals — built for watchers who want more than a species list PDF."
        image={adventures[0].image}
      >
        <Link className="btn btn-primary" to="#dawn-index-title">
          Check Dawn Index
        </Link>
        <Link className="btn btn-ghost" to="/services?category=Birding">
          Book birding services
        </Link>
      </PageHero>

      <section className="page-section section-perf">
        <div className="container destinations-page">
          <Reveal>
            <p className="section-label">Corridors</p>
            <h2 className="section-title">Three birding landscapes, mapped as living routes.</h2>
          </Reveal>
          <div className="destination-board">
            {destinations.map((place, index) => (
              <Reveal key={place.name} delay={0.05 * index}>
                <article className="destination-panel">
                  <OptimizedImage src={place.image} alt="" width={640} height={420} />
                  <p className="place">{place.place}</p>
                  <h3>{place.name}</h3>
                  <p>{place.note}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="container page-section">
        <DawnIndex />
      </div>
    </>
  )
}

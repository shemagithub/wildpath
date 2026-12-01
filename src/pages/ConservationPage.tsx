import { Link } from 'react-router-dom'
import { HabitatPulse } from '../components/features/HabitatPulse'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { conservationPoints } from '../data/content'
import { usePageMeta } from '../hooks/usePageMeta'
import { images } from '../lib/images'

export function ConservationPage() {
  usePageMeta(
    'Conservation',
    'See WildPath Habitat Pulse stewardship metrics and book conservation-linked adventures.',
  )

  return (
    <>
      <PageHero
        eyebrow="Conservation"
        title="Stewardship you can feel in the field."
        lead="Tourism funds monitoring, local guiding, and habitat care — shown as a living pulse, not a footnote."
        image={images.conservation}
      >
        <Link className="btn btn-primary" to="#habitat-pulse-title">
          View Habitat Pulse
        </Link>
        <Link className="btn btn-ghost" to="/services?category=Conservation">
          Book stewardship days
        </Link>
      </PageHero>

      <section className="page-section section-perf">
        <div className="container conservation-story">
          {conservationPoints.map((point, index) => (
            <Reveal key={point.title} delay={0.05 * index}>
              <article className="story-point">
                <span>{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h2>{point.title}</h2>
                  <p>{point.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <div className="container page-section">
        <HabitatPulse />
      </div>
    </>
  )
}

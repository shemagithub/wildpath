import { images } from '../lib/images'
import { OptimizedImage } from './OptimizedImage'
import { Reveal } from './Reveal'

export function About() {
  return (
    <section className="about section-perf" id="about" aria-labelledby="about-title">
      <div className="container about-grid">
        <Reveal>
          <p className="section-label">Who we are</p>
          <h2 id="about-title" className="section-title">
            Paths shaped by wings, water, and wild ground.
          </h2>
          <p className="section-lead">
            WildPath Eco-Ventures designs immersive eco-adventures across East Africa. We connect
            travelers with expert local guides for birding, conservation fieldwork, dual-sport
            rides, highland hikes, and quiet water journeys — always with habitat care at the
            center.
          </p>
          <div className="about-stat-row">
            <div className="about-stat">
              <strong>120+</strong>
              <span>Bird species regularly encountered</span>
            </div>
            <div className="about-stat">
              <strong>5</strong>
              <span>Adventure disciplines on offer</span>
            </div>
            <div className="about-stat">
              <strong>3</strong>
              <span>Countries on our birding routes</span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.06} className="about-aside">
          <OptimizedImage
            src={images.about}
            alt="Misty highland landscape across East Africa"
            width={900}
            height={1125}
          />
          <p className="about-aside-caption">Dawn corridors where the forest still leads.</p>
        </Reveal>
      </div>
    </section>
  )
}

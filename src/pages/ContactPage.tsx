import { useMemo, useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { company } from '../data/content'
import { usePageMeta } from '../hooks/usePageMeta'
import { apiPost } from '../lib/api'
import { images } from '../lib/images'

export function ContactPage() {
  usePageMeta(
    'Contact',
    'Contact WildPath Eco-Ventures to plan birding, hiking, motorbiking, tours, and custom East Africa trips.',
  )

  const [params] = useSearchParams()
  const wovenPath = params.get('path') ?? ''
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const defaultMessage = useMemo(() => {
    if (!wovenPath) return ''
    return `I'd like to plan this woven path:\n${wovenPath}\n\nPreferred dates / group size:`
  }, [wovenPath])

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    setSubmitting(true)
    const form = new FormData(event.currentTarget)
    try {
      await apiPost('/api/enquiries', {
        name: String(form.get('name') || ''),
        email: String(form.get('email') || ''),
        interest: String(form.get('interest') || ''),
        message: String(form.get('message') || ''),
        wovenPath,
      })
      setSent(true)
      event.currentTarget.reset()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not send enquiry')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Send a field note. We’ll shape the route."
        lead="Share dates, group size, and — if you used Path Weaver — your woven itinerary arrives ready to refine."
        image={images.about}
      />

      <section className="page-section section-perf">
        <div className="container contact-shell">
          <Reveal>
            <p className="section-label">Field desk</p>
            <h2 className="section-title">Tell us where the trail should go.</h2>
            <div className="contact-details">
              <a href={`mailto:${company.email}`}>
                <span>Email</span>
                <strong>{company.email}</strong>
              </a>
              <a href={`tel:${company.phone.replace(/\s/g, '')}`}>
                <span>Phone</span>
                <strong>{company.phone}</strong>
              </a>
              <p>
                <span>Base</span>
                <strong>{company.location}</strong>
              </p>
            </div>
            {wovenPath ? (
              <div className="woven-banner" role="status">
                <p className="section-label">Imported from Path Weaver</p>
                <p>{wovenPath}</p>
              </div>
            ) : null}
          </Reveal>

          <Reveal delay={0.08}>
            <form className="contact-form" onSubmit={onSubmit}>
              <div className="form-row">
                <div className="field">
                  <label htmlFor="name">Name</label>
                  <input id="name" name="name" type="text" autoComplete="name" required />
                </div>
                <div className="field">
                  <label htmlFor="email">Email</label>
                  <input id="email" name="email" type="email" autoComplete="email" required />
                </div>
              </div>

              <div className="field">
                <label htmlFor="interest">Interest</label>
                <select id="interest" name="interest" defaultValue="Custom mixed itinerary">
                  <option>Bird watching & conservation</option>
                  <option>Birding East Africa</option>
                  <option>Motorbiking adventures</option>
                  <option>Hiking expeditions</option>
                  <option>Water-based activities</option>
                  <option>Custom mixed itinerary</option>
                </select>
              </div>

              <div className="field">
                <label htmlFor="message">Field note</label>
                <textarea
                  id="message"
                  name="message"
                  defaultValue={defaultMessage}
                  placeholder="Dates, group size, and what you hope to experience..."
                  required
                />
              </div>

              {error ? (
                <p className="form-note" role="alert" style={{ color: '#9b3b2e' }}>
                  {error}
                </p>
              ) : null}

              <button className="btn btn-dark" type="submit" disabled={submitting}>
                {submitting ? 'Sending…' : 'Send enquiry'}
              </button>

              {sent ? (
                <p className="form-success" role="status">
                  Thanks — your field note is ready. We’ll reply soon.
                </p>
              ) : (
                <p className="form-note">We typically respond within one business day.</p>
              )}
            </form>
          </Reveal>
        </div>
      </section>
    </>
  )
}

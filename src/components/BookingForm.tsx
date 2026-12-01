import { useState, type FormEvent } from 'react'
import type { Service } from '../data/services'
import { apiPost } from '../lib/api'

type BookingFormProps = {
  service: Service
}

export function BookingForm({ service }: BookingFormProps) {
  const [sent, setSent] = useState(false)
  const [refCode, setRefCode] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    setSubmitting(true)
    const form = new FormData(event.currentTarget)

    try {
      const booking = await apiPost<{
        code: string
        serviceId: string
        serviceTitle: string
        date: string
        guests: number
        createdAt: string
      }>('/api/bookings', {
        serviceId: service.id,
        name: String(form.get('name') || ''),
        email: String(form.get('email') || ''),
        phone: String(form.get('phone') || ''),
        date: String(form.get('date') || ''),
        guests: Number(form.get('guests') || 2),
        notes: String(form.get('notes') || ''),
      })

      setRefCode(booking.code)
      setSent(true)

      try {
        const existing = JSON.parse(sessionStorage.getItem('wildpath-bookings') || '[]') as unknown[]
        sessionStorage.setItem(
          'wildpath-bookings',
          JSON.stringify(
            [
              {
                code: booking.code,
                serviceId: booking.serviceId,
                serviceTitle: booking.serviceTitle,
                date: booking.date,
                guests: String(booking.guests),
                createdAt: booking.createdAt,
              },
              ...existing,
            ].slice(0, 8),
          ),
        )
        window.dispatchEvent(new Event('wildpath-booking'))
      } catch {
        /* ignore storage errors */
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not send booking request')
    } finally {
      setSubmitting(false)
    }
  }

  if (sent) {
    return (
      <div className="booking-success" role="status">
        <p className="section-label">Booking received</p>
        <h3>You’re on the trail list.</h3>
        <p>
          We received your request for <strong>{service.title}</strong>. Our desk will confirm
          availability and next steps shortly.
        </p>
        <p className="booking-ref">
          Reference: <strong>{refCode}</strong>
        </p>
      </div>
    )
  }

  return (
    <form className="contact-form booking-form" onSubmit={onSubmit}>
      <p className="section-label">Book this service</p>
      <h3 className="booking-form-title">{service.title}</h3>
      <p className="booking-price">
        From {service.currency} {service.priceFrom}
        <span> / group baseline</span>
      </p>

      {error ? (
        <p className="form-note" role="alert" style={{ color: '#9b3b2e' }}>
          {error}
        </p>
      ) : null}

      <div className="form-row">
        <div className="field">
          <label htmlFor="book-name">Full name</label>
          <input id="book-name" name="name" type="text" autoComplete="name" required />
        </div>
        <div className="field">
          <label htmlFor="book-email">Email</label>
          <input id="book-email" name="email" type="email" autoComplete="email" required />
        </div>
      </div>

      <div className="form-row">
        <div className="field">
          <label htmlFor="book-date">Preferred date</label>
          <input id="book-date" name="date" type="date" required />
        </div>
        <div className="field">
          <label htmlFor="book-guests">Guests</label>
          <input
            id="book-guests"
            name="guests"
            type="number"
            min={1}
            max={20}
            defaultValue={2}
            required
          />
        </div>
      </div>

      <div className="field">
        <label htmlFor="book-phone">Phone / WhatsApp</label>
        <input id="book-phone" name="phone" type="tel" autoComplete="tel" required />
      </div>

      <div className="field">
        <label htmlFor="book-notes">Notes</label>
        <textarea
          id="book-notes"
          name="notes"
          placeholder="Fitness level, pickup point, or special requests..."
        />
      </div>

      <button className="btn btn-dark" type="submit" disabled={submitting}>
        {submitting ? 'Sending…' : 'Request booking'}
      </button>
      <p className="form-note">No payment taken here — we confirm availability first.</p>
    </form>
  )
}

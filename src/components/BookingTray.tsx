import { ClipboardList, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

type StoredBooking = {
  code: string
  serviceId: string
  serviceTitle: string
  date: string
  guests: string
  createdAt: string
}

export function BookingTray() {
  const [open, setOpen] = useState(false)
  const [bookings, setBookings] = useState<StoredBooking[]>([])

  const refresh = () => {
    try {
      const raw = sessionStorage.getItem('wildpath-bookings')
      setBookings(raw ? (JSON.parse(raw) as StoredBooking[]) : [])
    } catch {
      setBookings([])
    }
  }

  useEffect(() => {
    refresh()
    const onStorage = () => refresh()
    window.addEventListener('storage', onStorage)
    window.addEventListener('wildpath-booking', onStorage)
    return () => {
      window.removeEventListener('storage', onStorage)
      window.removeEventListener('wildpath-booking', onStorage)
    }
  }, [])

  if (bookings.length === 0) return null

  return (
    <div className={`booking-tray${open ? ' open' : ''}`}>
      <button
        type="button"
        className="booking-tray-toggle"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <ClipboardList size={16} aria-hidden="true" />
        <span>My bookings ({bookings.length})</span>
      </button>

      {open ? (
        <div className="booking-tray-panel" role="dialog" aria-label="Recent booking requests">
          <div className="booking-tray-head">
            <strong>Recent requests</strong>
            <button type="button" aria-label="Close" onClick={() => setOpen(false)}>
              <X size={16} />
            </button>
          </div>
          <ul>
            {bookings.map((item) => (
              <li key={item.code}>
                <Link to={`/services/${item.serviceId}#book`} onClick={() => setOpen(false)}>
                  <strong>{item.serviceTitle}</strong>
                  <span>
                    {item.code} · {item.date || 'date TBD'} · {item.guests} guests
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  )
}

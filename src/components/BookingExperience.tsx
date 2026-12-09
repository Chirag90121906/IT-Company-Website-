import { useEffect, useMemo, useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { AlertCircle, ArrowUpRight, CalendarDays, Check, Clock, Loader2 } from 'lucide-react'
import { bookingTimezones, meetingPurposes, slotsForDate, upcomingDates } from '../data/booking'

type Status = 'idle' | 'sending' | 'success' | 'error'

export function BookingExperience() {
  const dates = useMemo(() => upcomingDates(), [])
  const [date, setDate] = useState(dates[0]?.value ?? '')
  const [timezone, setTimezone] = useState('UTC')
  const [slot, setSlot] = useState('')
  const [form, setForm] = useState({ name: '', email: '', company: '', purpose: meetingPurposes[0], notes: '', website: '' })
  const [status, setStatus] = useState<Status>('idle')
  const [message, setMessage] = useState('')
  const [calendarUrl, setCalendarUrl] = useState('')

  useEffect(() => {
    const resolved = Intl.DateTimeFormat().resolvedOptions().timeZone
    if (resolved) setTimezone(resolved)
  }, [])

  const timeZoneOptions = bookingTimezones.includes(timezone) ? bookingTimezones : [timezone, ...bookingTimezones]
  const slots = useMemo(() => slotsForDate(date, timezone), [date, timezone])

  const update = (key: keyof typeof form) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((current) => ({ ...current, [key]: event.target.value }))

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!slot) {
      setStatus('error')
      setMessage('Choose an available time before requesting the call.')
      return
    }
    if (form.name.trim().length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setStatus('error')
      setMessage('Add your name and a valid work email.')
      return
    }
    setStatus('sending')
    setMessage('')
    try {
      const response = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, slot, timezone }),
      })
      if (response.status === 503 || response.status === 404) {
        setStatus('error')
        setMessage('Booking is not connected yet, so nothing was sent. Email hello@aetheron.example and we will arrange a time manually.')
        return
      }
      if (response.status === 409) {
        setStatus('error')
        setMessage('That time has just been taken. Choose another slot.')
        setSlot('')
        return
      }
      if (!response.ok) {
        setStatus('error')
        setMessage('We could not record that request. Please try again, or use the contact page.')
        return
      }
      const payload = (await response.json().catch(() => null)) as { booking?: { calendarUrl?: string | null } } | null
      setCalendarUrl(payload?.booking?.calendarUrl ?? '')
      setStatus('success')
      setMessage('Your request was recorded. A confirmation email is sent only when email delivery is configured.')
    } catch {
      setStatus('error')
      setMessage('The booking service could not be reached. Please email hello@aetheron.example instead.')
    }
  }

  if (status === 'success') {
    return (
      <section className="booking-section section-pad">
        <div className="booking-success" role="status">
          <span className="booking-success-icon"><Check size={26} /></span>
          <span className="eyebrow">REQUEST RECEIVED</span>
          <h2>Thank you, {form.name.split(' ')[0]}.</h2>
          <p>{message}</p>
          <p className="booking-success-slot">{slot ? new Date(slot).toLocaleString('en', { dateStyle: 'full', timeStyle: 'short', timeZone: timezone }) : ''} · {timezone}</p>
          {calendarUrl && (
            <a className="button button-primary booking-calendar" href={calendarUrl} download="aetheron-discovery-call.ics">
              <CalendarDays size={16} /> Add to your calendar (.ics)
            </a>
          )}
          <div className="booking-success-actions">
            <a className="text-link" href="mailto:hello@aetheron.example">hello@aetheron.example <ArrowUpRight size={15} /></a>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="booking-section section-pad">
      <div className="booking-layout">
        <div className="booking-intro">
          <span className="eyebrow">30 MINUTES / DISCOVERY CALL</span>
          <h2>A useful first<br /><em>conversation.</em></h2>
          <p>Choose an example slot, share what you are exploring, and we will confirm a time. Availability below is a demonstration schedule, not a live calendar.</p>
          <ul className="booking-facts">
            <li><Clock size={16} /> 30-minute introductory call</li>
            <li><CalendarDays size={16} /> Times shown in your selected timezone</li>
            <li><AlertCircle size={16} /> No booking is stored until the backend is configured</li>
          </ul>
        </div>

        <form className="booking-form" onSubmit={submit} noValidate>
          <div className="booking-step">
            <span className="eyebrow">01 / DATE</span>
            <div className="booking-dates" role="group" aria-label="Available dates">
              {dates.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={date === option.value}
                  className={date === option.value ? 'is-selected' : ''}
                  onClick={() => { setDate(option.value); setSlot('') }}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <div className="booking-step">
            <span className="eyebrow">02 / TIME</span>
            <label className="booking-timezone">
              Timezone
              <select value={timezone} onChange={(event) => { setTimezone(event.target.value); setSlot('') }}>
                {timeZoneOptions.map((zone) => <option key={zone} value={zone}>{zone.replace(/_/g, ' ')}</option>)}
              </select>
            </label>
            {slots.length === 0 ? (
              <p className="booking-empty">No example slots remain on this date. Choose another day.</p>
            ) : (
              <div className="booking-slots" role="group" aria-label="Available times">
                {slots.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={slot === option.value}
                    className={slot === option.value ? 'is-selected' : ''}
                    onClick={() => setSlot(option.value)}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="booking-step">
            <span className="eyebrow">03 / DETAILS</span>
            <div className="booking-fields">
              <label>Name<input value={form.name} onChange={update('name')} autoComplete="name" required /></label>
              <label>Work email<input type="email" value={form.email} onChange={update('email')} autoComplete="email" required /></label>
              <label>Company<input value={form.company} onChange={update('company')} autoComplete="organization" /></label>
              <label>Purpose<select value={form.purpose} onChange={update('purpose')}>{meetingPurposes.map((purpose) => <option key={purpose}>{purpose}</option>)}</select></label>
              <label className="booking-wide">What would you like to discuss?<textarea rows={3} value={form.notes} onChange={update('notes')} placeholder="A sentence or two is enough." /></label>
              <label className="booking-honeypot" aria-hidden="true">Website<input value={form.website} onChange={update('website')} tabIndex={-1} autoComplete="off" /></label>
            </div>
          </div>

          {status === 'error' && <p className="booking-error" role="alert"><AlertCircle size={16} /> {message}</p>}
          <button className="button button-primary" type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? <><Loader2 className="spin" size={16} /> Requesting…</> : <>Request this time <ArrowUpRight size={16} /></>}
          </button>
          <small>By requesting a call you agree to be contacted about this enquiry. Nothing is sent to a third party until the booking backend is configured.</small>
        </form>
      </div>
    </section>
  )
}

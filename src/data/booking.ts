export const bookingTimezones = [
  'UTC',
  'Europe/London',
  'Europe/Berlin',
  'Europe/Lisbon',
  'America/New_York',
  'America/Chicago',
  'America/Los_Angeles',
  'America/Sao_Paulo',
  'Asia/Dubai',
  'Asia/Kolkata',
  'Asia/Singapore',
  'Asia/Tokyo',
  'Australia/Sydney',
]

export const meetingPurposes = [
  'New project discovery',
  'AI or data exploration',
  'Existing platform review',
  'Partnership conversation',
  'Something else',
]

/**
 * Example availability only. Times are UTC and describe a demonstration
 * schedule; they are not connected to a real calendar.
 */
export const availability = {
  startHour: 9,
  endHour: 16,
  slotMinutes: 30,
  weekdays: [1, 2, 3, 4, 5],
  daysAhead: 14,
}

export type BookingSlot = { value: string; label: string; dateLabel: string }

const dateKey = (date: Date) =>
  `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, '0')}-${String(date.getUTCDate()).padStart(2, '0')}`

export function upcomingDates(now = new Date()): { value: string; label: string }[] {
  const dates: { value: string; label: string }[] = []
  const cursor = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()))
  for (let i = 0; dates.length < 6 && i < availability.daysAhead; i += 1) {
    cursor.setUTCDate(cursor.getUTCDate() + 1)
    if (!availability.weekdays.includes(cursor.getUTCDay())) continue
    dates.push({
      value: dateKey(cursor),
      label: cursor.toLocaleDateString('en', { weekday: 'short', month: 'short', day: 'numeric', timeZone: 'UTC' }),
    })
  }
  return dates
}

export function slotsForDate(date: string, timeZone: string, now = new Date()): BookingSlot[] {
  const slots: BookingSlot[] = []
  const formatter = new Intl.DateTimeFormat('en', { hour: '2-digit', minute: '2-digit', timeZone, hour12: false })
  for (let minutes = availability.startHour * 60; minutes < availability.endHour * 60; minutes += availability.slotMinutes) {
    const hour = Math.floor(minutes / 60)
    const minute = minutes % 60
    const value = new Date(`${date}T${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}:00.000Z`)
    if (value.getTime() <= now.getTime()) continue
    slots.push({
      value: value.toISOString(),
      label: formatter.format(value),
      dateLabel: value.toLocaleDateString('en', { weekday: 'short', month: 'short', day: 'numeric', timeZone }),
    })
  }
  return slots
}

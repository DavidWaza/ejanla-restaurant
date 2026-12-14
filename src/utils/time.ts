/**
 * One display zone (ARCHITECTURE.md §5.3). Every branch is in Nigeria, so
 * "is it open?" and "is it Thursday?" are always answered in Africa/Lagos,
 * whatever zone the visitor's phone is set to.
 */
export const APP_TIME_ZONE = 'Africa/Lagos'

export type Weekday = 'sun' | 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat'

const WEEKDAYS: Weekday[] = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat']

export interface ZonedNow {
  weekday: Weekday
  /** Minutes since local midnight in the display zone. */
  minutes: number
  /** YYYY-MM-DD in the display zone — the value an <input type="date"> wants. */
  isoDate: string
}

export function zonedNow(at: Date = new Date()): ZonedNow {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: APP_TIME_ZONE,
    weekday: 'short',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(at)

  const get = (type: Intl.DateTimeFormatPartTypes) => parts.find((p) => p.type === type)?.value ?? ''
  const weekdayIndex = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'))

  return {
    weekday: WEEKDAYS[weekdayIndex] ?? 'sun',
    minutes: Number(get('hour')) * 60 + Number(get('minute')),
    isoDate: `${get('year')}-${get('month')}-${get('day')}`,
  }
}

/** "21:30" → "9:30 PM". */
export function formatClock(hhmm: string): string {
  const [h = 0, m = 0] = hhmm.split(':').map(Number)
  const suffix = h >= 12 ? 'PM' : 'AM'
  const hour = h % 12 === 0 ? 12 : h % 12
  return `${hour}:${String(m).padStart(2, '0')} ${suffix}`
}

/** "2026-12-24" → "Thu, 24 Dec 2026", read as a calendar date in the display zone. */
export function formatCalendarDate(isoDate: string): string {
  const [y, mo, d] = isoDate.split('-').map(Number)
  if (!y || !mo || !d) return isoDate
  return new Intl.DateTimeFormat('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(y, mo - 1, d)))
}

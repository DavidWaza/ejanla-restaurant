import type { Branch } from '@/features/branches/domain/branches'
import { formatCalendarDate, formatClock } from '@/utils/time'

export type BookingType = 'table' | 'vip' | 'private'

export const BOOKING_TYPES: { value: BookingType; label: string }[] = [
  { value: 'table', label: 'Table' },
  { value: 'vip', label: 'VIP Lounge' },
  { value: 'private', label: 'Private Dining' },
]

export const BOOKING_COPY = {
  eyebrow: 'Reservations',
  title: 'Book a Table or the VIP Lounge.',
  intro:
    "Fill this in and we'll open WhatsApp with your booking ready to send to the branch. The team will confirm your reservation directly.",
  cta: 'Send Booking on WhatsApp',
}

export interface BookingRequest {
  branch: Branch
  type: BookingType
  name: string
  date: string
  time: string
  guests: number
  notes: string
}

/** Every half hour from opening until 90 minutes before close. */
export function bookingSlots(branch: Branch): string[] {
  const slots: string[] = []
  for (let m = branch.opensAt + 60; m <= branch.closesAt - 90; m += 30) {
    slots.push(`${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`)
  }
  return slots
}

export function bookingMissing(req: BookingRequest): string[] {
  const missing: string[] = []
  if (!req.name.trim()) missing.push('your name')
  if (!req.date) missing.push('a date')
  if (!req.time) missing.push('a time')
  if (!(req.guests >= 1)) missing.push('number of guests')
  return missing
}

export function bookingMessage(req: BookingRequest): string {
  const type = BOOKING_TYPES.find((t) => t.value === req.type)?.label ?? 'Table'
  return [
    `Hello Ejanla ${req.branch.name}, I'd like to make a booking.`,
    '',
    `Booking: ${type}`,
    `Name: ${req.name.trim()}`,
    `Date: ${formatCalendarDate(req.date)}`,
    `Time: ${formatClock(req.time)}`,
    `Guests: ${req.guests}`,
    req.notes.trim() ? `Notes: ${req.notes.trim()}` : '',
  ]
    .filter((line, i, all) => line !== '' || all[i - 1] !== '')
    .join('\n')
    .trim()
}

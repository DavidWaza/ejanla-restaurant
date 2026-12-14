import { describe, expect, it } from 'vitest'
import { getBranch } from '@/features/branches/domain/branches'
import { getMenuItem, type MenuItem } from '@/features/menu/domain/menu'
import { bookingMessage, bookingMissing, bookingSlots } from '@/features/booking/domain/booking'
import { detailsMissing, orderMessage, orderReference } from '../order'

const tilapia = getMenuItem('grilled-tilapia') as MenuItem
const prawns = getMenuItem('prawns-platter') as MenuItem

describe('order message', () => {
  it('lists every line, the branch and the delivery address', () => {
    const msg = orderMessage({
      reference: 'EJ-TEST1',
      branch: getBranch('lekki'),
      lines: [
        { item: tilapia, qty: 2, lineTotal: 50000 },
        { item: prawns, qty: 1, lineTotal: 30000 },
      ],
      subtotal: 80000,
      isEstimate: true,
      details: { name: 'Ada', fulfilment: 'delivery', address: '12 Admiralty Way', notes: '' },
    })
    expect(msg).toContain('Ejanla Lekki Phase 1')
    expect(msg).toContain('2 × Grilled Tilapia — ₦50,000')
    expect(msg).toContain('1 × Prawns Platter — from ₦30,000')
    expect(msg).toContain('Subtotal: from ₦80,000')
    expect(msg).toContain('Delivery to: 12 Admiralty Way')
    expect(msg).not.toContain('Notes:')
  })

  it('requires an address only for delivery', () => {
    expect(detailsMissing({ name: 'Ada', fulfilment: 'pickup', address: '', notes: '' })).toEqual([])
    expect(detailsMissing({ name: '', fulfilment: 'delivery', address: ' ', notes: '' })).toEqual([
      'your name',
      'a delivery address',
    ])
  })

  it('makes a short readable reference', () => {
    expect(orderReference(123456789)).toMatch(/^EJ-[A-Z2-9]{5}$/)
  })
})

describe('booking', () => {
  const branch = getBranch('abuja')

  it('offers half-hour slots inside opening hours', () => {
    const slots = bookingSlots(branch)
    expect(slots[0]).toBe('10:00')
    expect(slots.at(-1)).toBe('21:30')
  })

  it('formats the WhatsApp message', () => {
    const req = { branch, type: 'vip' as const, name: 'Tunde', date: '2026-12-24', time: '20:00', guests: 6, notes: '' }
    expect(bookingMissing(req)).toEqual([])
    const msg = bookingMessage(req)
    expect(msg).toContain('Booking: VIP Lounge')
    expect(msg).toContain('Date: Thu, 24 Dec 2026')
    expect(msg).toContain('Time: 8:00 PM')
    expect(msg).toContain('Guests: 6')
  })
})

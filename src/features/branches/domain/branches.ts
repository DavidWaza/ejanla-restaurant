import { media } from '@/utils/links'

export type BranchId = 'abuja' | 'lekki' | 'surulere'

export interface Branch {
  id: BranchId
  name: string
  shortName: string
  city: 'Abuja' | 'Lagos'
  address: string
  hoursLabel: string
  /** Opening window in minutes since midnight, Africa/Lagos. */
  opensAt: number
  closesAt: number
  phone: string
  phoneIntl: string
  whatsapp: string
  /** International digits for wa.me links. */
  whatsappIntl: string
  features: string[]
  image: string
}

const DAILY_9_TO_11 = { hoursLabel: 'Daily, 9:00 AM – 11:00 PM', opensAt: 9 * 60, closesAt: 23 * 60 }

export const BRANCHES: Branch[] = [
  {
    id: 'abuja',
    name: 'Abuja Flagship',
    shortName: 'Abuja',
    city: 'Abuja',
    address: '45b, Suez Crescent, Abacha Estate, Wuse Zone 4 (by Sheraton back-gate), Abuja',
    ...DAILY_9_TO_11,
    phone: '0705 416 8090',
    phoneIntl: '+2347054168090',
    whatsapp: '0906 934 5808',
    whatsappIntl: '2349069345808',
    features: [
      'Private dining room',
      'All-you-can-eat & happy-hour food',
      'QSR fast-food section',
      'Ejanla Shortlet Apartments on site',
    ],
    image: media('abuja/2ee9e16d-2aec-407f-a9fc-ab97f1b556c1.webp'),
  },
  {
    id: 'lekki',
    name: 'Lekki Phase 1',
    shortName: 'Lekki',
    city: 'Lagos',
    address: '40 Fola Osibo Road, Lekki Phase 1, Lagos',
    ...DAILY_9_TO_11,
    phone: '0707 246 6058',
    phoneIntl: '+2347072466058',
    whatsapp: '0705 677 8589',
    whatsappIntl: '2347056778589',
    features: [
      'Luxury seafood & grill dining',
      'Signature cocktails',
      'Lounge experience',
      'Seafood, Grills & Fries focus (no QSR section)',
    ],
    image: media('lekki/097d10c0-1365-4ec8-903d-ea107ed40726.webp'),
  },
  {
    id: 'surulere',
    name: 'Surulere',
    shortName: 'Surulere',
    city: 'Lagos',
    address: '37 Bode Thomas Street, Surulere, Lagos',
    ...DAILY_9_TO_11,
    phone: '0703 241 8505',
    phoneIntl: '+2347032418505',
    whatsapp: '0805 864 4466',
    whatsappIntl: '2348058644466',
    features: ['Dine-in', 'Takeaway', 'Fast delivery via Chowdeck & Glovo'],
    image: media('surulere/f99dc2b2-5047-4c96-8f52-e67387be5abf.webp'),
  },
]

export const DEFAULT_BRANCH_ID: BranchId = 'abuja'

export function getBranch(id: BranchId): Branch {
  return BRANCHES.find((b) => b.id === id) ?? (BRANCHES[0] as Branch)
}

export function isBranchId(value: unknown): value is BranchId {
  return BRANCHES.some((b) => b.id === value)
}

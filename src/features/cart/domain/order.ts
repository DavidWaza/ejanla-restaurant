import type { Branch } from '@/features/branches/domain/branches'
import type { ResolvedCartLine } from '@/stores/cart-store'
import { displayName, formatNaira } from '@/utils/format'

export type Fulfilment = 'pickup' | 'delivery' | 'dine-in'

export const FULFILMENT_OPTIONS: { value: Fulfilment; label: string; icon: 'branch' | 'delivery' | 'dine' }[] = [
  { value: 'pickup', label: 'Pickup', icon: 'branch' },
  { value: 'delivery', label: 'Delivery', icon: 'delivery' },
  { value: 'dine-in', label: 'Dine-in', icon: 'dine' },
]

export interface OrderDetails {
  name: string
  fulfilment: Fulfilment
  address: string
  notes: string
}

export type CheckoutStep = 'bag' | 'details' | 'review' | 'sent'

export const CHECKOUT_STEPS: { id: Exclude<CheckoutStep, 'sent'>; label: string }[] = [
  { id: 'bag', label: 'Bag' },
  { id: 'details', label: 'Details' },
  { id: 'review', label: 'Review' },
]

/** A short reference the branch and the diner can both quote. */
export function orderReference(now = Date.now()): string {
  const alphabet = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'
  let n = now
  let ref = ''
  for (let i = 0; i < 5; i++) {
    ref += alphabet[n % alphabet.length]
    n = Math.floor(n / alphabet.length)
  }
  return `EJ-${ref}`
}

export function detailsMissing(details: OrderDetails): string[] {
  const missing: string[] = []
  if (!details.name.trim()) missing.push('your name')
  if (details.fulfilment === 'delivery' && !details.address.trim()) missing.push('a delivery address')
  return missing
}

export function orderMessage(input: {
  reference: string
  branch: Branch
  lines: ResolvedCartLine[]
  subtotal: number
  isEstimate: boolean
  details: OrderDetails
}): string {
  const { reference, branch, lines, subtotal, isEstimate, details } = input
  const how =
    details.fulfilment === 'delivery'
      ? `Delivery to: ${details.address.trim()}`
      : details.fulfilment === 'pickup'
        ? 'Pickup at the branch'
        : 'Dine-in'

  const items = lines.map((l) => {
    const from = l.item.priceMax !== undefined ? 'from ' : ''
    return `${l.qty} × ${displayName(l.item.name)} — ${from}${formatNaira(l.lineTotal)}`
  })

  return [
    `Hello Ejanla ${branch.name}, I'd like to place an order.`,
    `Ref: ${reference}`,
    '',
    ...items,
    '',
    `Subtotal: ${isEstimate ? 'from ' : ''}${formatNaira(subtotal)}`,
    '',
    `Name: ${details.name.trim()}`,
    how,
    details.notes.trim() ? `Notes: ${details.notes.trim()}` : '',
  ]
    .join('\n')
    .trim()
}

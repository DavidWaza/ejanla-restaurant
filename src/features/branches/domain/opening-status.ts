import type { Tone } from '@/components/n'
import { zonedNow } from '@/utils/time'
import type { Branch } from './branches'

/**
 * Registry + resolver for "is it open?" (ARCHITECTURE.md §5.1 shape):
 * a canonical status, a registry entry for how it looks, and one resolver.
 */
export type OpeningStatus = 'open' | 'closing_soon' | 'opening_soon' | 'closed'

export const OPENING_STATUS: Record<OpeningStatus, { label: string; tone: Tone; pulse: boolean }> = {
  open: { label: 'Open now', tone: 'kelp', pulse: true },
  closing_soon: { label: 'Closing soon', tone: 'amber', pulse: true },
  opening_soon: { label: 'Opens soon', tone: 'amber', pulse: false },
  closed: { label: 'Closed · opens 9 AM', tone: 'muted', pulse: false },
}

const SOON_MINUTES = 60

export function resolveOpeningStatus(branch: Branch, at: Date = new Date()): OpeningStatus {
  const { minutes } = zonedNow(at)
  if (minutes >= branch.opensAt && minutes < branch.closesAt) {
    return branch.closesAt - minutes <= SOON_MINUTES ? 'closing_soon' : 'open'
  }
  if (minutes < branch.opensAt && branch.opensAt - minutes <= SOON_MINUTES) return 'opening_soon'
  return 'closed'
}

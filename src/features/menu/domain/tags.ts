import type { Tone } from '@/components/n'

/**
 * Menu tag registry: canonical tag → how it renders. Screens never decide
 * what "Signature" looks like (ARCHITECTURE.md §5.1).
 */
export type MenuTagId = 'featured' | 'bestseller' | 'signature' | 'value' | 'sharing' | 'sundays'

export const MENU_TAGS: Record<MenuTagId, { label: string; tone: Tone }> = {
  featured: { label: 'Featured', tone: 'muted' },
  bestseller: { label: 'Bestseller', tone: 'ember' },
  signature: { label: 'Signature', tone: 'ink' },
  value: { label: 'Value', tone: 'kelp' },
  sharing: { label: 'For Sharing', tone: 'amber' },
  sundays: { label: 'Sundays only', tone: 'amber' },
}

/** "Featured" is a sort signal, not something a diner needs to read twice. */
export const VISIBLE_TAGS: MenuTagId[] = ['bestseller', 'signature', 'value', 'sharing', 'sundays']

/**
 * Tones are semantic, not colours (ARCHITECTURE.md §5.1). A registry maps a
 * domain value to a tone; this file maps the tone to classes. Re-colouring
 * "ember" everywhere is one edit here.
 */
export type Tone = 'ember' | 'kelp' | 'amber' | 'ink' | 'muted' | 'danger'

export const TONE_CLASSES: Record<Tone, { fg: string; bg: string; bd: string; dot: string }> = {
  ember: { fg: 'text-accent-600', bg: 'bg-accent-50', bd: 'border-accent-150', dot: 'bg-accent-500' },
  kelp: { fg: 'text-green-600', bg: 'bg-green-50', bd: 'border-green-150', dot: 'bg-green-500' },
  amber: { fg: 'text-yellow-600', bg: 'bg-yellow-50', bd: 'border-yellow-150', dot: 'bg-yellow-500' },
  ink: { fg: 'text-base-0', bg: 'bg-base-900', bd: 'border-base-900', dot: 'bg-base-0' },
  muted: { fg: 'text-base-550', bg: 'bg-base-100', bd: 'border-base-150', dot: 'bg-base-400' },
  danger: { fg: 'text-red-600', bg: 'bg-red-50', bd: 'border-red-150', dot: 'bg-red-500' },
}

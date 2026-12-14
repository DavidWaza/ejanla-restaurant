/** Remote media lives in Ejanla's public Supabase bucket. */
export const MEDIA_BASE =
  'https://rnfarluyndnsmjzogasl.supabase.co/storage/v1/object/public/website-media'

export const media = (path: string) => `${MEDIA_BASE}/${path}`

export const SOCIAL = {
  instagram: 'https://instagram.com/ejanla.ng',
  instagramHandle: '@ejanla.ng',
  linktree: 'https://linktr.ee/ejanla',
  glovo: 'https://glovoapp.com/ng/en/',
  chowdeck: 'https://chowdeck.com/',
} as const

/** Click-to-chat with a pre-filled message. `number` is international, digits only. */
export function whatsappLink(number: string, message?: string): string {
  const base = `https://wa.me/${number}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

export function telLink(international: string): string {
  return `tel:${international}`
}

export function mapsLink(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`
}

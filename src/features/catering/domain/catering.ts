import type { Branch } from '@/features/branches/domain/branches'
import { media } from '@/utils/links'

/** Copy as the site words it. */
export const CATERING_COPY = {
  eyebrow: 'Private Parties & Corporate Catering',
  title: 'We handle the fish, the platters and the vibes.',
  intro: 'Birthdays, team dinners, launches and owambe-size orders.',
  cta: 'Enquire on WhatsApp',
} as const

/** The occasions the site names, offered as a picker so the enquiry arrives pre-filled. */
export const OCCASIONS = [
  { id: 'birthday', label: 'Birthdays', phrase: 'a birthday' },
  { id: 'team-dinner', label: 'Team dinners', phrase: 'a team dinner' },
  { id: 'launch', label: 'Launches', phrase: 'a launch' },
  { id: 'owambe', label: 'Owambe-size orders', phrase: 'an owambe-size order' },
] as const

export type OccasionId = (typeof OCCASIONS)[number]['id']

/** Real Ejanla photos: guests, tables and the platters that feed them. */
export const CATERING_PHOTOS = {
  feast: {
    src: media('celebrations/7e3edb77-04da-4ff4-a922-3442c5023b26.webp'),
    alt: 'A group gathered around a loaded seafood platter at Ejanla',
  },
  table: {
    src: media('celebrations/8f054c1f-36c9-4977-a77b-65ec1c718403.webp'),
    alt: 'A long table of guests at an Ejanla get-together',
  },
  platter: {
    src: media('menu/fa9d7636-fd36-4f91-8b6f-f6205bee3839.webp'),
    alt: 'The Ejanla Royal Platter',
  },
} as const

/**
 * The headline split so a photo sits after "fish", "platters" and "vibes".
 * Joined (lead + word + after), it reads exactly as CATERING_COPY.title.
 */
export const CATERING_HEADLINE = [
  { lead: 'We handle the ', word: 'fish', after: ',', image: media('menu/2a1fdcf1-96f8-4f12-8cd0-ce41e6068297.webp') },
  { lead: ' the ', word: 'platters', after: '', image: media('menu/f4005e46-c469-4561-ae49-e72643764ead.webp') },
  {
    lead: ' and the ',
    word: 'vibes',
    after: '.',
    image: media('celebrations/f39ae521-efde-4069-b7ea-215c56f2a80c.webp'),
  },
] as const

export function cateringMessage(branch: Branch, occasion: OccasionId | null): string {
  const what = OCCASIONS.find((o) => o.id === occasion)?.phrase
  return what
    ? `Hello Ejanla ${branch.name}, I'd like to enquire about a private party / corporate catering for ${what}.`
    : `Hello Ejanla ${branch.name}, I'd like to enquire about a private party / corporate catering.`
}

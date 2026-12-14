import { media, SOCIAL } from '@/utils/links'

export const BRAND = {
  name: 'Ejanla',
  suffix: 'Foods',
  motto: 'Premium or nothing',
  headline: 'The Biggest Fish Plug in Abuja & Lagos',
  intro:
    'Flame-grilled fish, seafood platters, cocktails and Arabian tea, served in a lounge that feels like a night out. Wuse Zone 4, Lekki Phase 1 and Surulere.',
  footerLine: 'The Biggest Fish Plug in Abuja & Lagos. Premium or nothing.',
  logo: media('logo/fac1198a-0176-4349-99e8-495c3211fe35.jpg'),
} as const

export const HERO_DISH = {
  eyebrow: 'Signature',
  name: 'Signature Catfish',
  sides: 'With fried yam, plantain, coleslaw & pepper sauce',
  image: media('hero/538033ef-37ff-435f-9a2f-02d39a4bac60.webp'),
} as const

export const RATING = { score: '4.5', count: '614+', source: 'Google reviews' } as const

export const VIBE_STATS = [
  { value: '4.5', suffix: '★', label: '614+ Google Reviews' },
  { value: '86.6K', suffix: '+', label: `Instagram community ${SOCIAL.instagramHandle}` },
  { value: '3', suffix: '', label: 'Branches in Abuja & Lagos' },
] as const

export const NAV_LINKS = [
  { id: 'menu', label: 'Menu' },
  { id: 'specials', label: 'Specials' },
  { id: 'catering', label: 'Catering' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'branches', label: 'Branches' },
  { id: 'shortlets', label: 'Shortlets' },
  { id: 'reviews', label: 'Reviews' },
] as const

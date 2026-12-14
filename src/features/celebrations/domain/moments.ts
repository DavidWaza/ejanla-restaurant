import type { BranchId } from '@/features/branches/domain/branches'
import { media } from '@/utils/links'

export type MomentKind = 'birthdays' | 'vip' | 'group'

export const MOMENT_FILTERS: { id: MomentKind | 'all'; label: string }[] = [
  { id: 'all', label: 'All Moments' },
  { id: 'birthdays', label: 'Birthdays & Sparklers' },
  { id: 'vip', label: 'VIP Lounge & Cocktails' },
  { id: 'group', label: 'Group Feasts' },
]

export const MOMENT_KIND_LABEL: Record<MomentKind, string> = {
  birthdays: 'Birthdays',
  vip: 'VIP Lounge',
  group: 'Group Feasts',
}

export interface Moment {
  id: string
  title: string
  kind: MomentKind
  branch: BranchId
  image: string
}

export const MOMENTS: Moment[] = [
  {
    id: 'family-and-friends',
    title: 'Family and friends gathering',
    kind: 'group',
    branch: 'abuja',
    image: media('celebrations/7e3edb77-04da-4ff4-a922-3442c5023b26.webp'),
  },
  {
    id: 'sparkler-parade',
    title: 'Surprise birthday sparkler parade',
    kind: 'birthdays',
    branch: 'abuja',
    image: media('celebrations/f39ae521-efde-4069-b7ea-215c56f2a80c.webp'),
  },
  {
    id: 'get-together',
    title: 'Get together or any impromptu celebration, we will host you',
    kind: 'group',
    branch: 'abuja',
    image: media('celebrations/06d23fd8-70a4-4684-b9e2-8ec2400f1eb1.webp'),
  },
  {
    id: 'karaoke-section',
    title: 'Karaoke section',
    kind: 'group',
    branch: 'abuja',
    image: media('celebrations/8f054c1f-36c9-4977-a77b-65ec1c718403.webp'),
  },
]

export const CELEBRATIONS_COPY = {
  eyebrow: 'Celebrations & Nightlife',
  title: 'Celebrate Your Moments at Ejanla',
  intro:
    'From surprise birthday sparklers and VIP lounge nights to group seafood feasts—see how Abuja & Lagos celebrate with us.',
  planTitle: 'Your table, your moment.',
  planBody:
    "Birthdays, anniversaries, proposals or a night out with the crew. Tell us the date and we'll set it up.",
  planCta: 'Plan Your Celebration / Book a Table',
}

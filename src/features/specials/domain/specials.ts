import type { IconName } from '@/utils/icons'
import { media } from '@/utils/links'
import type { Weekday } from '@/utils/time'

export interface WeeklySpecial {
  id: string
  day: Weekday
  dayLabel: string
  price: string
  title: string
  description?: string
  icon: IconName
  flyer: string
  flyerAlt: string
}

export const WEEKLY_SPECIALS_INTRO = {
  eyebrow: 'Weekly Specials & Events',
  title: 'Something worth coming back for, every week.',
}

/** Ordered as the site lists them. */
export const WEEKLY_SPECIALS: WeeklySpecial[] = [
  {
    id: 'thursday-movie-night',
    day: 'thu',
    dayLabel: 'Every Thursday',
    price: 'Free',
    title: 'Free Cow Leg Pepper Soup & Movie Night',
    description: 'Pull up for movie night and enjoy complimentary cow leg pepper soup while it lasts.',
    icon: 'movie',
    flyer: media('events/a9e401c3-884d-4558-a7a5-fe0d280c1486.webp'),
    flyerAlt: 'Free Cow Leg Pepper Soup & Movie Night flyer',
  },
  {
    id: 'sunday-unlimited-cocktails',
    day: 'sun',
    dayLabel: 'Every Sunday',
    price: '₦20,000',
    title: 'Unlimited Cocktails',
    description: 'Sip as much as you like from our cocktail bar for one flat price.',
    icon: 'cocktail',
    flyer: media('events/9dcfed5d-a85b-4a35-a9f4-a8f91075162d.webp'),
    flyerAlt: 'Unlimited Cocktails flyer',
  },
  {
    id: 'friday-karaoke',
    day: 'fri',
    dayLabel: 'Every Friday',
    price: 'Free',
    title: 'Karaoke',
    icon: 'karaoke',
    flyer: media('events/3e95b82d-4fbc-4bc5-8e9e-7c7fa434f636.webp'),
    flyerAlt: 'KARAOKE flyer',
  },
]

export const PRIVATE_PARTIES = {
  title: 'Private Parties & Corporate Catering',
  description:
    'Birthdays, team dinners, launches and owambe-size orders. We handle the fish, the platters and the vibes.',
  cta: 'Enquire on WhatsApp',
}

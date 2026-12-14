export interface ReviewHighlight {
  id: string
  title: string
  body: string
  branchLabel: string
}

export const REVIEWS_COPY = {
  eyebrow: 'What Diners Say',
  title: 'Loved across Abuja & Lagos.',
  rating: '4.5 from 614+ Google reviews',
  disclaimer: 'Unattributed highlights summarise recurring themes from public diner reviews.',
}

export const REVIEW_HIGHLIGHTS: ReviewHighlight[] = [
  {
    id: 'hospitality',
    title: 'Warm hospitality',
    body: 'Guests often mention the staff by name: friendly, attentive service that makes a casual dinner feel like a VIP night out.',
    branchLabel: 'Surulere',
  },
  {
    id: 'lounge',
    title: 'Lounge vibes',
    body: 'Great music, chilled cocktails and a lively crowd. Reviewers describe it as the spot for both date nights and group hangouts.',
    branchLabel: 'Lekki',
  },
  {
    id: 'portions',
    title: 'Generous portions',
    body: 'A common theme in reviews: the portions are big. Platters easily feed more than one, and nobody leaves hungry.',
    branchLabel: 'Lekki',
  },
]

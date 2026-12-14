import { media } from '@/utils/links'

export const SHORTLETS = {
  location: 'Wuse Zone 4, Abuja',
  eyebrow: 'Ejanla Shortlet Apartments · Abuja',
  title: 'Dine in style. Stay in luxury.',
  /** Pills set into the headline after "style" and "luxury". */
  headlinePhotos: {
    dine: media('abuja/2ee9e16d-2aec-407f-a9fc-ab97f1b556c1.webp'),
    stay: media('shortlets/da6b4ffb-71f5-4e9e-b13e-8567b5890e63.webp'),
  },
  body: 'Book a stay at our Wuse Zone 4 shortlet apartments and keep the Ejanla experience going all night, with the flagship restaurant and lounge right at your doorstep.',
  perks: [
    'Moments from the Ejanla Abuja flagship restaurant & lounge',
    'Wuse Zone 4, by Sheraton back-gate',
    'Book your stay and your table in one WhatsApp chat',
    'Ideal for business trips, staycations & weekends',
  ],
  cta: 'Check Availability on WhatsApp',
  whatsappMessage: 'Hello Ejanla, I would like to check availability at the Ejanla Shortlet Apartments in Wuse Zone 4.',
  photos: [
    { src: media('shortlets/da6b4ffb-71f5-4e9e-b13e-8567b5890e63.webp'), alt: 'Ejanla Shortlet Apartment' },
    { src: media('shortlets/498f853b-ba2d-4862-a4a3-9c3807ab7ffe.webp'), alt: 'Shortlet apartment interior' },
    { src: media('shortlets/68daba43-f447-4957-8b45-841c40071bff.webp'), alt: 'Shortlet apartment interior' },
    { src: media('shortlets/b5b44130-e075-482d-acea-30c69a43c17e.webp'), alt: 'Shortlet apartment interior' },
  ],
} as const

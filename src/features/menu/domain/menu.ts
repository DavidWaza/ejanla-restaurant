import { media } from '@/utils/links'
import type { MenuTagId } from './tags'

export type MenuCategoryId = 'grilled-fish' | 'platters' | 'rice' | 'sides' | 'drinks'

export interface MenuCategory {
  id: MenuCategoryId
  name: string
  /** Shown under the category heading. */
  note?: string
}

export interface MenuItem {
  id: string
  name: string
  category: MenuCategoryId
  /** Naira. For a range, the lower bound. */
  price: number
  priceMax?: number
  description?: string
  tags: MenuTagId[]
  image: string
}

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'grilled-fish',
    name: 'Signature Grilled Fish',
    note: 'Served with fried yam, plantain, coleslaw & signature pepper sauce',
  },
  { id: 'platters', name: 'Platters & Seafood Specials' },
  { id: 'rice', name: 'Rice & Nigerian Mains' },
  { id: 'sides', name: 'Sides & Fries' },
  { id: 'drinks', name: 'Drinks & Arabian Tea' },
]

const img = (uuid: string) => media(`menu/${uuid}.webp`)

/** Pills set into the menu headline after "Fire-grilled" and "seafood-loaded". */
export const MENU_HEADLINE_PHOTOS = {
  grilled: img('98f0a0e1-30c8-4fba-a8c8-c5bdc2a6e1f1'),
  seafood: img('fa9d7636-fd36-4f91-8b6f-f6205bee3839'),
} as const

/**
 * The full menu as published on ejanla-website.vercel.app. Every branch serves
 * the same list; prices are in Naira and "may vary slightly by branch".
 */
export const MENU_ITEMS: MenuItem[] = [
  // Signature Grilled Fish
  {
    id: 'grilled-tilapia',
    name: 'Grilled Tilapia',
    category: 'grilled-fish',
    price: 25000,
    description: 'Whole tilapia, slow-grilled over open flame and glazed in house spice.',
    tags: ['featured', 'bestseller'],
    image: img('2a1fdcf1-96f8-4f12-8cd0-ce41e6068297'),
  },
  {
    id: 'grilled-croaker',
    name: 'Grilled Croaker',
    category: 'grilled-fish',
    price: 30000,
    description: 'Firm, meaty croaker grilled to a smoky char with signature pepper sauce.',
    tags: ['featured', 'signature'],
    image: img('c880b1dd-1dfe-4989-82b7-bdbbc19dc571'),
  },
  {
    id: 'juicy-grilled-catfish',
    name: 'Juicy Grilled Catfish',
    category: 'grilled-fish',
    price: 30000,
    description: 'Fresh catfish, marinated overnight and grilled till juicy inside, crisp outside.',
    tags: ['featured', 'signature'],
    image: img('98f0a0e1-30c8-4fba-a8c8-c5bdc2a6e1f1'),
  },
  {
    id: 'fisherman-soup',
    name: 'FISHERMAN SOUP',
    category: 'grilled-fish',
    price: 65000,
    description: 'Served with 6 wraps of pounded yam.',
    tags: [],
    image: img('11ae7dfc-7ad5-4968-a201-1688f784ac63'),
  },
  {
    id: 'croaker',
    name: 'CROAKER',
    category: 'grilled-fish',
    price: 30000,
    description: 'Served with mix fries.',
    tags: [],
    image: img('292b6dfc-07a9-4569-a0d9-5d1af1593990'),
  },
  {
    id: 'special-grilled-tilapia',
    name: 'Special Grilled Tilapia Fish',
    category: 'grilled-fish',
    price: 40000,
    description: 'The Ejanla experience at an easy price. Full grilled fish with all the sides.',
    tags: ['value'],
    image: img('c96464aa-f34b-4e3a-8900-2e536392b91d'),
  },

  // Platters & Seafood Specials
  {
    id: 'seafood-boil',
    name: 'Seafood Boil',
    category: 'platters',
    price: 50000,
    description: 'Prawns, crab and more tossed in spicy butter sauce.',
    tags: ['featured', 'signature'],
    image: img('4faaef6d-6126-4820-aabd-fbef54f1c9af'),
  },
  {
    id: 'rice-combo',
    name: 'RICE COMBO',
    category: 'platters',
    price: 20000,
    tags: [],
    image: img('156a4d8c-b4cc-48a8-8453-819db5c42e05'),
  },
  {
    id: 'chicken-platter',
    name: 'CHICKEN PLATTER',
    category: 'platters',
    price: 20000,
    tags: [],
    image: img('fa266909-3bd4-40a8-9095-cfbe2bf68d66'),
  },
  {
    id: 'mullet-platter',
    name: 'MULLET PLATTER',
    category: 'platters',
    price: 17000,
    tags: [],
    image: img('53b13f12-b2d8-4d3d-b508-7774dc956c9c'),
  },
  {
    id: 'pretty-and-spicy',
    name: 'PRETTY & SPICY',
    category: 'platters',
    price: 30000,
    tags: [],
    image: img('632f1ebd-02ca-4894-96a6-38e073010422'),
  },
  {
    id: 'self-love-platter',
    name: 'Self-Love Platter',
    category: 'platters',
    price: 20000,
    description: 'A generous solo platter for when you deserve the good stuff.',
    tags: [],
    image: img('a3d67cd6-3c5e-49b3-88d7-fdcf4b98ec55'),
  },
  {
    id: 'turkey-platter',
    name: 'Turkey Platter',
    category: 'platters',
    price: 25000,
    description: 'Peppered, grilled turkey with sides and sauce.',
    tags: [],
    image: img('8a098f60-544f-4d25-a1c9-6f4e0db81bcf'),
  },
  {
    id: 'ejanla-royal-platter',
    name: 'Ejanla Royal Platter',
    category: 'platters',
    price: 150000,
    description: 'The crown jewel. Grilled fish, proteins and sides built for sharing.',
    tags: ['sharing'],
    image: img('fa9d7636-fd36-4f91-8b6f-f6205bee3839'),
  },
  {
    id: 'seafood-okra',
    name: 'Seafood Okra with Pounded Yam',
    category: 'platters',
    price: 30000,
    description: 'Rich okra loaded with seafood, served with smooth pounded yam.',
    tags: [],
    image: img('6850c9de-5f3a-47c3-b9e0-872b5c99a37f'),
  },
  {
    id: 'catfish',
    name: 'Catfish',
    category: 'platters',
    price: 40000,
    description: 'Hot, aromatic pepper soup. Choose catfish, tilapia or chicken.',
    tags: [],
    image: img('a25f1571-96a2-4691-acba-d2aa1867b0fd'),
  },

  // Rice & Nigerian Mains
  {
    id: 'seafood-rice-bowl',
    name: 'SEAFOOD RICE BOWL',
    category: 'rice',
    price: 40000,
    tags: [],
    image: img('a3eefcdf-3335-4b17-8c13-bf93b456d21b'),
  },

  // Sides & Fries
  {
    id: 'prawns-platter',
    name: 'PRAWNS PLATTER',
    category: 'sides',
    price: 30000,
    priceMax: 40000,
    description: 'Classic potato fries.',
    tags: [],
    image: img('f4005e46-c469-4561-ae49-e72643764ead'),
  },
  {
    id: 'shisha',
    name: 'SHISHA',
    category: 'sides',
    price: 6000,
    tags: [],
    image: img('ddc5b8ec-40b5-41bf-8fa7-6cf5087e4adc'),
  },

  // Drinks & Arabian Tea
  {
    id: 'arabian-tea',
    name: 'Arabian Tea',
    category: 'drinks',
    price: 6000,
    description: 'Ejanla’s famous spiced Arabian tea. Available at every branch.',
    tags: ['featured'],
    image: img('7f0d6034-b594-4c25-b88e-cd46da25f41a'),
  },
  {
    id: 'sunday-unlimited-cocktails',
    name: 'Sunday Unlimited Cocktails',
    category: 'drinks',
    price: 20000,
    description: 'All the cocktails you want, every Sunday.',
    tags: ['sundays'],
    image: img('4df04a99-694c-46a8-98ba-0268dd266b9c'),
  },
  {
    id: 'signature-cocktails',
    name: 'Signature Cocktails',
    category: 'drinks',
    price: 10000,
    description: 'House-crafted cocktails from the Ejanla bar.',
    tags: [],
    image: img('760d2636-949b-434a-8d52-d27cebb0e29a'),
  },
  {
    id: 'fresh-milkshakes',
    name: 'Fresh Milkshakes',
    category: 'drinks',
    price: 9000,
    description: 'Thick, creamy shakes blended to order.',
    tags: [],
    image: img('d65edd78-868c-43b2-80d8-34160b89b6f8'),
  },
]

export function getMenuItem(id: string): MenuItem | undefined {
  return MENU_ITEMS.find((item) => item.id === id)
}

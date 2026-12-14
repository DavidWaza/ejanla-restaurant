# Ejanla Foods — web app

Ordering, booking and discovery for Ejanla's three branches (Abuja Flagship, Lekki Phase 1,
Surulere). Vue 3 + Vite + Tailwind v4 + Three.js. All copy, prices and photos come from the
published Ejanla site; dish and venue photos are served from Ejanla's Supabase bucket.

```sh
npm install
npm run dev          # Vite dev server
npm run type-check   # vue-tsc
npm run test:unit    # vitest (cart store, order + booking messages)
npm run lint         # oxlint + eslint
npm run build
```

## How it's built

Follows the design-system and slice conventions in [ARCHITECTURE.md](ARCHITECTURE.md),
adapted from Nuxt to plain Vite (explicit imports instead of auto-registration).

| Where                          | What                                                                 |
| ------------------------------ | -------------------------------------------------------------------- |
| `src/assets/css/tailwind.css`  | Tokens. `--color-*: initial` — stock Tailwind colours render nothing |
| `src/components/n/`            | Design system: composable parts, CVA variants in `*-variants.ts`     |
| `src/features/<slice>/domain`  | Content and pure rules (menu, branches, booking, order messages)     |
| `src/features/<slice>/ui`      | Section components, named by folder prefix (`m-menu`, `ct-bag`, …)   |
| `src/features/hero/three/`     | The Three.js hero scene (framework-free, lazy-loaded chunk)          |
| `src/stores/`                  | Pinia: selected branch and bag (persisted), UI state                 |
| `src/utils/`                   | `cn`, icon map, Africa/Lagos time, money, links                      |

Orders and bookings are sent as pre-filled WhatsApp messages to the selected branch — the
same channel the original site uses. There is no backend.

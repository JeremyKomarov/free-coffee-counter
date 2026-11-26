# Free Coffee Counter

Tracks coffee cups bought at each coffee shop. Each shop has a "buy N, get 1 free" target, set when the shop is added. Any coffee type counts toward the target. Single-owner app: only one person uses it.

**End goal:** every screen is fully responsive on mobile, iPad, laptop, desktop, and wide desktop, and nothing breaks.

## Stack

- Next.js 16 (App Router, Cache Components on), **JavaScript only**: no TypeScript, no `.ts`/`.tsx` files
- Supabase (Postgres + Auth)
- SCSS modules (`*.module.scss`)
- `lucide-react` for icons
- `react-leaflet` + `leaflet` with OpenStreetMap tiles for the map
- Deploy on Vercel

## Commands

- `npm run dev`: start the dev server
- `npm run build`: production build
- `npm run lint`: lint
- `supabase migration new <name>`: create a migration
- `supabase db push`: apply migrations

## Env vars

Put them in `.env.local`. Never commit `.env*` files.

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `NEXT_PUBLIC_WHATSAPP_NUMBER`: owner's number, international format, digits only (e.g. `972501234567`)

## Project structure

Feature-based layout:

```
src/
  app/                    # routes only, thin: compose feature components
  features/
    auth/  shops/  tracker/  achievements/  map/  notifications/
      components/<Name>/  # Name.jsx + Name.module.scss
      hooks/              # state + logic (useShops, useAddCup, ...)
      services/           # Supabase queries only
      utils/
  shared/
    components/<Name>/    # Button, Card, Modal, ProgressRing, ...
    lib/supabase/         # client.js (browser), proxy.js (session refresh)
    styles/               # _tokens.scss, _breakpoints.scss, globals.scss
  proxy.js                # Next 16 "middleware": redirects signed-out users to /login
supabase/migrations/
```

Rules:

- One folder per component, holding its `.jsx` and `.module.scss`.
- Separate UI from logic. Components render only. They never call Supabase.
- Put logic in `hooks/` and data access in `services/`.
- Move a component to `shared/` once 2 or more features use it.
- Data is fetched client-side through services; RLS protects it. Pages in `src/app` stay thin server components.
- Next 16 differs from older versions. Read `node_modules/next/dist/docs/` before using a Next API.
- SCSS partials in `src/shared/styles` import by name: `@use "breakpoints" as bp;` (set in `next.config.mjs`).

## Data model (Supabase)

Every table has `owner_id` (defaults to `auth.uid()`).

- `shops`: `id`, `name`, `address`, `lat`, `lng`, `cups_required` (int > 0), `created_at`
- `purchases`: `id`, `shop_id` → `shops`, `coffee_type` (free text), `is_free` (bool), `purchased_at`
- `achievements`: `id`, `key` (unique), `unlocked_at`

Rules:

- Progress = paid cups since the last free cup at that shop. Compute it. Do not store it.
- Auth: one owner account in Supabase Auth. Disable public sign-ups.
- Enable RLS on every table. Only the authenticated owner can read or write.
- Change the schema only through migration files in `supabase/migrations/`. Never edit it by hand in the dashboard.

## Features

- **Tracker**: add a cup to a shop, show progress toward the free cup, redeem the free cup.
- **Shops**: add and edit shops. `cups_required` is set on create.
- **WhatsApp notification**: when a shop reaches its target, show a button that opens `https://wa.me/<NEXT_PUBLIC_WHATSAPP_NUMBER>?text=<encodeURIComponent(message)>`. The owner sends it from their own WhatsApp. Do not use the WhatsApp API, bots, or unofficial libraries (whatsapp-web.js, Baileys).
- **Achievements**: define rules in code (`features/achievements/utils/rules.js`). Save unlocks to the `achievements` table.
- **Map**: show shop pins with their progress. Load Leaflet with `next/dynamic` and `ssr: false`.

## UI

- Pastel colors, fun and playful design.
- Define all colors, radii, spacing, and shadows as CSS variables in `shared/styles/_tokens.scss`. No hard-coded hex values in components.
- Every screen fits `100dvh`. No page-level scroll. Scroll only inside dedicated list areas.
- Mobile-first. Use the mixins from `shared/styles/_breakpoints.scss`:
  - mobile: < 640px
  - tablet (iPad): 640–1023px
  - laptop: 1024–1439px
  - desktop: 1440–1919px
  - wide desktop: ≥ 1920px
- Icons come only from `lucide-react`.

## Definition of done

- Every changed screen is checked at all 5 breakpoints: no overflow, overlap, or clipping, and it fits `100dvh`.
- `npm run lint` and `npm run build` pass.
- Schema changes have a migration file.

## Don't

- Add TypeScript.
- Add UI or CSS frameworks (MUI, Tailwind, Bootstrap, etc.).
- Call Supabase from components.
- Commit `.env*` files or secrets.

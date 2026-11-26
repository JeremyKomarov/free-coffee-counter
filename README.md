# Free Coffee Counter

Track coffee cups per shop and get a WhatsApp nudge when a free coffee is ready.
Next.js 16 (JavaScript) + Supabase + SCSS modules. See `CLAUDE.md` for project rules.

## Setup

1. Install dependencies: `npm install`
2. Create a Supabase project at https://supabase.com.
3. Apply the schema. Either:
   - install the Supabase CLI, run `supabase link`, then `supabase db push`, or
   - paste `supabase/migrations/20261126000000_init.sql` into the Supabase SQL editor and run it.
4. Create your owner account: Supabase dashboard → Authentication → Users → Add user (email + password).
5. Turn off public sign-ups: Authentication → Sign In / Providers → disable "Allow new users to sign up".
6. Copy `.env.example` to `.env.local` and fill in:
   - `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` (Project Settings → API)
   - `NEXT_PUBLIC_WHATSAPP_NUMBER`: your number with country code, digits only
7. Run `npm run dev` and open http://localhost:3000.

## Deploy (Vercel)

Import the project in Vercel and add the same three env vars.

## Commands

- `npm run dev`: dev server
- `npm run build`: production build
- `npm run lint`: lint

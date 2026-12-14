# The Decoderz

Website for **The Decoderz** — *The story behind the headline.* Pakistan · Global · Tech news, explained in plain English.

Next.js (App Router) + TypeScript + Tailwind, deployed on Vercel. Database (later): PostgreSQL on AWS RDS.

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev        # http://localhost:3000
```

`npm run build` and `npm run lint` must pass before deploying.

## Where things are

- Brand colors and fonts: `src/app/globals.css`
- Site name, tagline, social links: `src/config/site.ts`
- Platform sections (News, Blogs, Study Abroad, Jobs …): `src/config/sections.ts`
- Landing page: `src/app/(site)/page.tsx` → sections in `src/components/landing/`
- Logo: `src/components/brand/`

Architecture, data model and roadmap: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

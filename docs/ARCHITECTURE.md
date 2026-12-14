# The Decoderz — Architecture & Roadmap

Yeh document batata hai ke website kaise bani hai aur aage kaise barhegi.
Har naya feature isi plan ke andar fit hona chahiye.

## Stack

| Hissa | Choice | Kyun |
|---|---|---|
| Frontend + Backend | **Next.js (App Router), TypeScript** — ek hi app | Pages, API (Route Handlers) aur Server Actions ek jagah; Vercel pe zero-config deploy |
| Styling | Tailwind CSS v4, brand tokens `src/app/globals.css` mein | Har page automatically theme pe rahega |
| Hosting | **Vercel** | Preview deploy har branch pe, CDN, ISR |
| Database | **PostgreSQL on AWS RDS** (ap-southeast-2, khidmathomecare wala instance, alag `thedecoderz` database + alag user) | Relational data: posts, categories, jobs, users |
| ORM | Drizzle ORM + node-postgres, migrations `drizzle/` mein | Type-safe queries, serverless-friendly |
| Media (images) | AWS S3 (browser se seedha presigned upload) | DB mein sirf URL |
| Auth (admin panel) | Apna chhota session system (DB sessions, httpOnly cookie, scrypt) — roles: admin, editor, author | Sirf team login karegi; koi external service nahi |
| Domain | Hostinger pe kharida, DNS Vercel ki taraf point | — |

Abhi alag backend server ki zaroorat **nahi**. Next.js ke Route Handlers (`src/app/api/...`)
aur Server Actions hi backend hain. Alag API service tab banayein jab mobile app ya
koi doosra client aaye.

## Folder structure

```
src/
  app/
    layout.tsx            Root: fonts, metadata, <html>
    globals.css           Brand tokens (colors, fonts)
    icon.svg              Favicon (Lens mark)
    (site)/               Public website — header + footer shell
      page.tsx            Landing page  ← abhi yahan hain
      news/               (Phase 1)
      blog/               (Phase 1)
      study-abroad/       (Phase 2)
      jobs/               (Phase 3)
    (admin)/admin/        Team ka dashboard: posts likhna, publish karna (Phase 1)
    api/                  Route Handlers: webhooks, uploads, public API
  components/
    brand/                Logo, Lens mark, pillar icons
    ui/                   Container, Card, ButtonLink, Eyebrow …
    layout/               Header, footer
    landing/              Landing page ke sections
    <feature>/            Har feature ke apne components (news/, jobs/ …)
  config/
    site.ts               Naam, tagline, social links, nav
    sections.ts           Platform sections + status (live / coming-soon)
  db/                     (Phase 1) schema, client, migrations
  lib/                    (Phase 1) auth, s3 upload, helpers
```

Rule: **page sirf data laata hai aur components jorta hai.** Database queries `src/db/` ya
feature ke `queries.ts` mein; UI `components/` mein.

## Data model (Phase 1 se shuru)

News, blog aur study-abroad articles **ek hi `posts` table** mein, `type` column ke saath.
Is se editor, SEO, tags aur search ek dafa bante hain aur har section use karta hai.

```
users        id, name, email, role (admin|editor|author), avatar_url
posts        id, type (news|blog|study_abroad|tech), title, slug (unique), excerpt,
             body (rich text JSON / MDX), cover_image_url, status (draft|published),
             author_id → users, published_at, updated_at, seo_title, seo_description
categories   id, name, slug, type
post_categories  post_id, category_id
tags / post_tags (same pattern)

-- Phase 2 (Study Abroad ka structured data)
countries     id, name, slug, flag
scholarships  id, title, country_id, level, deadline, link, funding, post_id (optional)

-- Phase 3 (Job portal)
companies     id, name, logo_url, website
jobs          id, title, slug, company_id, location, country, remote, type,
              salary_min, salary_max, apply_url, deadline, status, published_at
```

## Roadmap

- **Phase 0 — Existence (ho gaya):** static landing page, Vercel deploy, domain connect.
- **Phase 1 — Publishing (ho gaya):** RDS + Drizzle, admin login, `/admin` dashboard,
  Markdown editor (preview ke saath), S3 image upload, categories, `/news` aur `/blog`
  (list + detail pages), NewsArticle/BlogPosting schema, sitemap mein posts,
  publish/edit/unpublish pe cache foran update (`updateTag`).
  Baad mein: author pages, har post ki apni OG image, category pages.
- **Phase 2 — Study Abroad:** guides (posts) + countries/scholarships filters, deadlines.
- **Phase 3 — Job Portal:** jobs list, filters (country, remote, type), job detail,
  admin se post. Baad mein: employer accounts, applications.
- **Phase 4 — Growth:** newsletter, search (pehle Postgres full-text), comments,
  analytics, Tech Tools directory.

Naya section launch karna ho to: route banayein `src/app/(site)/<slug>/`, phir
`src/config/sections.ts` mein us ka status `"live"` kar dein. Landing page khud update ho jayega.

## SEO

Jo already bana hua hai:

| Cheez | File |
|---|---|
| Title, description, robots, Open Graph, Twitter tags | `src/app/layout.tsx`, `src/config/site.ts` |
| Har page ka canonical + share card | `src/lib/seo/metadata.ts` → `pageMetadata()` |
| Structured data (NewsMediaOrganization + WebSite) | `src/lib/seo/json-ld.tsx` |
| Share image 1200×630 | `src/app/opengraph-image.tsx` |
| robots.txt (preview deploys pe noindex) | `src/app/robots.ts` |
| sitemap.xml (home + live sections) | `src/app/sitemap.ts` |
| Favicon, Apple icon, manifest, logo.png | `src/app/icon.svg`, `apple-icon.tsx`, `manifest.ts`, `public/logo.png` |
| Trust pages (About, Editorial policy, Privacy, Contact) + breadcrumbs | `src/app/(site)/*/page.tsx`, `components/layout/content-page.tsx` |
| FAQPage schema (home) | `components/landing/faq.tsx` |
| Branded 404 | `src/app/not-found.tsx` |
| Security headers | `next.config.ts` |
| Vercel Analytics + Speed Insights (real-user Core Web Vitals) | `src/app/layout.tsx` — dono Vercel dashboard mein enable hone chahiye |

Privacy policy ko site ke asal kaam ke mutabiq rakhein: accounts, newsletter, comments,
job applications ya ads aayein to pehle policy update karein.

Har naye page ke liye rules:
- `export const metadata = pageMetadata({ title, description, path })`, ya dynamic pages mein `generateMetadata` se.
  Kabhi canonical root layout mein na daalein.
- Page pe ek hi `<h1>`; sections `<h2>`; images pe `alt`; `next/image` use karein.
- Slug English/Roman Urdu mein, chhota aur keyword wala: `/news/petrol-price-increase-explained`.
- Post pages pe `NewsArticle` / `BlogPosting` JSON-LD (headline, image, datePublished,
  dateModified, author → author page). Author pages aur About / Contact / Editorial Policy
  pages banayein — Google News aur trust (E-E-A-T) ke liye zaroori.
- Har publish pe sitemap mein post jaye; posts zyada hon to Google News sitemap alag.
- Breadcrumbs (`BreadcrumbList` JSON-LD) category pages pe.

## Database & admin — commands

| Kaam | Command |
|---|---|
| Local Postgres (PGlite, port 5433) | `npm run db:local` |
| Schema badla → migration banayein | `npm run db:generate` |
| Migrations chalayein (`.env.local` ka `DATABASE_URL`) | `npm run db:migrate` |
| Admin banayein / password reset | `ADMIN_EMAIL`, `ADMIN_NAME`, `ADMIN_PASSWORD` set karke `npm run admin:create` |

Roles: **admin** (sab kuch + team), **editor** (sab posts publish/edit, topics), **author**
(sirf apne drafts; publish nahi kar sakta).

## Admin dashboard (`/admin`)

Sidebar wala dashboard. Pages: Overview (stats, recent posts, drafts), Posts (News/Blog
filter, status tabs, search), Topics (add/edit; har topic ka public page `/topics/<slug>`),
Team (sirf admin: members add, role change, password reset, remove), My account
(naam/bio, password change).

**Post editor ke SEO hisse:** focus keyword + live SEO score (15 checks), Template button
(News/Blog ka outline), Key takeaways (article ke upar), FAQs (article ke neeche + FAQPage
schema), Sources (article ke aakhir mein + schema `citation`).

**Images:** S3 bucket khidmathomecare ke saath share hai; is site ki har file sirf
`thedecoderz/` folder mein jati hai (`src/lib/storage/s3.ts`).

**Naya feature dashboard mein add karna:** page banayein
`src/app/(admin)/admin/(dashboard)/<naam>/page.tsx` (shuru mein `requireUser()`), phir
`src/config/admin-nav.ts` mein ek entry. `src/config/sections.ts` mein jo section
`coming-soon` hai woh sidebar ke "Coming soon" group mein khud dikhta hai.

## Deploy & infra notes

### Vercel
1. GitHub repo Vercel se import karein → framework Next.js auto-detect hoga.
2. Environment variables: `.env.example` dekhein. `NEXT_PUBLIC_SITE_URL` = asal domain.
3. Settings → Functions → Region ko RDS ke **same AWS region** pe rakhein:
   RDS `ap-southeast-2` (Sydney) = Vercel **`syd1`**. Pages cache se serve hote hain, is liye
   visitors ke liye region ka asar kam hai; admin aur publish ke liye zaroori hai.
4. `DATABASE_URL` deploy se **pehle** set ho — build published posts DB se parhta hai.

### Domain (Hostinger → Vercel)
Vercel project → Settings → Domains mein domain add karein; Vercel jo DNS records dikhaye
(aam taur pe apex ke liye `A` record aur `www` ke liye `CNAME`) wohi Hostinger ke
DNS Zone Editor mein daal dein. SSL Vercel khud deta hai.

### AWS RDS + Vercel — dhyan dein
- **Connections:** Vercel functions serverless hain. Pool chhota hai (max 3) aur Vercel
  `attachDatabasePool` se idle connections band karta hai. Content zyada tar cache se aata hai,
  is liye RDS Proxy (~$20+/mahina) ki zaroorat nahi.
- **Network access:** Vercel functions ki IP fixed nahi hoti. Options:
  1. Vercel ka static IP / Secure Compute feature (paid plan) → RDS security group sirf un IPs ko allow kare. *Behtar.*
  2. RDS publicly accessible + SSL lazmi + strong password + sirf app ka limited-permission DB user. Shuru ke liye chal jata hai, lekin risk zyada hai.
- Backups (automated snapshots) on rakhein; production aur development ke liye alag database.
- Secrets sirf Vercel env vars mein — kabhi git mein nahi.

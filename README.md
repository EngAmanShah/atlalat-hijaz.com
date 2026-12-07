# موقع مؤسسة إطلالة الحجاز للمقاولات العامة — Atlalat Hijaz Contracting

موقع ثنائي اللغة (عربي / إنجليزي) مبني على **Next.js 16 + Payload CMS 3** — كل محتوى الموقع يُدار من لوحة التحكم.
Bilingual (Arabic-first, RTL / English, LTR) website on **Next.js 16 + Payload CMS 3**. Every piece of content is editable from the admin dashboard.

---

## 🎨 الهوية — Brand

- Logo files: `public/brand/` (`logo.png` header lockup, `logo-white.png` for dark backgrounds, `logo-full*.png` stacked version, `mark*.png` emblem only, `favicon.png`, `og-default.jpg` share image).
- Colours: navy `#0b2b55` / deep navy `#061730` / gold `#c0953e` — editable in *Site settings → Appearance*.
- You can also upload different logos any time in *Site settings → General*.

## ⚡ التشغيل السريع — Quick start

Requirements: **Node.js 20.9+** and **PostgreSQL** (Docker is the easiest way).

```bash
# 1) Install
npm install

# 2) Environment
cp .env.example .env          # then edit PAYLOAD_SECRET (openssl rand -hex 32)

# 3) Database (local)
docker compose up -d

# 4) Fill the site with the bilingual starter content + create your admin user
npm run seed

# 5) Run
npm run dev
```

| URL | What |
| --- | --- |
| http://localhost:3000/ar | الموقع بالعربية (Arabic — default) |
| http://localhost:3000/en | English site |
| http://localhost:3000/admin | لوحة التحكم (Dashboard) |

> If you skip `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD`, Payload asks you to create the first admin user when you open `/admin`.

---

## 🎛️ ماذا يمكنك التحكم به من لوحة التحكم؟ — What the dashboard controls

| Dashboard section | What it controls |
| --- | --- |
| **الصفحات / Pages** | Any page is built from drag-and-drop sections: Hero, Official data bar, Marquee, About, Services grid, Why us, Sectors, Projects, Process, Stats, Testimonials, CTA, FAQ, Contact form, Rich text, Latest articles, Page header. |
| **الخدمات / Services** | Each service gets its own SEO page (`/ar/services/...`) with an icon, image, details, checklist, FAQs (→ Google FAQ rich results) and meta tags. |
| **المشاريع / Projects** | Portfolio with cover, gallery, category, location, year, client and area. The section stays hidden until you publish your first project. |
| **المدونة / Blog** | Articles for SEO (3 bilingual guides included). |
| **آراء العملاء / Testimonials** | Shown automatically once you add real ones. |
| **طلبات العملاء / Leads** | Every website quote request lands here with status tracking (new → contacted → visited → quoted → won). The visitor can also continue on WhatsApp. |
| **مكتبة الوسائط / Media** | Uploads are auto-converted to WebP, with a focal point and alt text in both languages. |
| **إعدادات الموقع / Site settings** | Name, logos, phone/WhatsApp/email, address, service area, hours, map, official numbers (CR / VAT / membership), social accounts, default SEO, Google Search Console / Bing verification, GA4 / GTM, **brand colours**, floating buttons, which page is Home / Services / Projects / Blog. |
| **القائمة العلوية / Header** | Top bar text, menu links, highlighted button. |
| **التذييل / Footer** | About text, link columns, official data, copyright. |

**Editing English:** open any document and switch the locale selector (top of the edit screen) from العربية to English. Untranslated fields fall back to Arabic.

**Headings:** a new line in a heading creates a line break; wrap words in `*asterisks*` to colour them gold.

**Links:** in any link field choose “Site content” to link to a page/service/article (the right language is used automatically), or “Custom URL” for `/services`, `#contact`, `tel:…`, `https://wa.me/…`.

---

## 🖼️ الصور — Images

**Your real work photos are already included** (edited: cropped, colour-corrected, watermark/borders removed):

- `src/seed/images/*.jpg` hold the main photos: hero, about, “why us”, the sector cards, and the construction / demolition / project-management services.
- `src/seed/images/gallery/01–16.jpg` feed the new **“من مواقع العمل” gallery** on the Home and Projects pages, which opens photos in a full-screen viewer.

`npm run seed` loads all of them into the dashboard (*Media*) with Arabic + English captions.

- **Change any image any time from the dashboard:** *Services → service → Service photo*, *Pages → page → section → Image*, *Pages → Home → “Work photo gallery” section → Photos* (drag to reorder, add or remove).
- **Missing real photos:** finishing (التشطيبات), renovation (الترميم), maintenance (الصيانة). Until you add them, `npm run images:download` fetches free stock photos for these. Your own files with the same names always win.

| File | Used for |
| --- | --- |
| hero | Home hero background |
| about | About section, “Choose a contractor” article |
| whyUs | “Why us” dark section |
| residential / commercial / interior | Sector cards, page headers |
| construction, excavation, finishing, renovation, planning, maintenance | The 6 service photos |

---

## 🔎 السيو — SEO (Arabic-first)

Built in:

- Separate, indexable URLs per language: `/ar/...` and `/en/...`, with **Arabic slugs** in Arabic URLs (e.g. `/ar/services/مقاولات-البناء-والتشييد`).
- `hreflang` (`ar-SA`, `en`, `x-default` → Arabic), canonical URLs, and translated-slug redirects (switching language always lands on the right translation).
- Per-page meta title / description / share image (SEO tab on every page, service, project and article), with a live Google preview in the dashboard.
- **Structured data (JSON-LD):** `GeneralContractor` (local business, with CR/VAT, address, geo, socials), `WebSite`, `BreadcrumbList`, `Service`, `FAQPage`, `BlogPosting`.
- `sitemap.xml` with language alternates, `robots.txt`, web manifest, Open Graph and Twitter cards.
- Performance: static pages with instant cache purge on save, `next/font` (IBM Plex Sans Arabic, Noto Kufi Arabic, Manrope), AVIF/WebP images, no icon fonts or jQuery.

### ✅ قائمة مهام السيو بعد الإطلاق — Post-launch SEO checklist

1. Set `NEXT_PUBLIC_SERVER_URL` to the real domain (e.g. `https://kme.sa`) **before** building.
2. Create a **Google Business Profile** for the establishment, then paste its link into *Site settings → Contact → Google Maps URL* and fill in the latitude/longitude. This is the single biggest win for “مقاول في جدة” searches.
3. Verify the site in **Google Search Console** (paste the code in *Site settings → SEO*) and submit `https://YOUR-DOMAIN/sitemap.xml`. Do the same in Bing Webmaster Tools.
4. Replace the stock photos with **real project photos**, with descriptive Arabic alt text.
5. Add real **projects** and **testimonials**, and real numbers in a **Stats** section (years, completed projects…).
6. Publish an Arabic article every 2–4 weeks that answers real customer questions (costs, timelines, materials, permits).

> **City:** the starter content targets **Jeddah**, because commercial registration numbers starting with `4030` are issued in Jeddah. If the establishment is based elsewhere, change the city/region in *Site settings* and adjust the copy on the services and FAQ pages.

---

## 🚀 النشر — Deployment

**Option A: VPS / any Node host (recommended for KSA)**

```bash
npm ci
npm run build      # needs DATABASE_URL reachable (pages are pre-rendered)
npm start          # port 3000 — put Nginx/Caddy + HTTPS in front
```

Uploaded media is stored in `./media`, so keep that folder on a persistent disk and back it up.

**Option B: Vercel / serverless.** Use a managed Postgres (Neon, Supabase…) and a cloud storage adapter for media (`@payloadcms/storage-s3` or `@payloadcms/storage-vercel-blob`), because serverless disks are not persistent.

**Database migrations (production).** In development Payload syncs the schema automatically. For production, run `npm run migrate:create` after schema changes and `npm run migrate` on deploy.

---

## 🧱 Project structure

```
src/
  app/(frontend)/[locale]/     Public site: home, [slug] pages, services, projects, blog
  app/(payload)/               Payload admin + REST/GraphQL API (generated boilerplate)
  app/sitemap.ts, robots.ts    SEO routes
  proxy.ts                     Language routing (/ → /ar, remembers visitor choice)
  payload.config.ts            CMS config: AR/EN localization, Postgres, SEO plugin
  collections/                 Pages, Services, Projects, Posts, Testimonials, Leads, Media, Users
  globals/                     Site settings, Header, Footer
  blocks/config.ts             Page-builder section definitions
  components/blocks/           Section renderers
  lib/seo.ts                   Metadata + JSON-LD builders
  i18n/config.ts               Locales + small UI strings (buttons, form labels)
  seed/                        Bilingual starter content
```

Useful scripts: `npm run generate:types` (full TS types into `src/payload-types.ts`), `npm run typecheck`, `SEED_FORCE=1 npm run seed` (wipe content and re-seed).

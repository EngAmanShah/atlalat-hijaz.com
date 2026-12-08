<div align="center">

<a href="https://itlalatalhijaz.com">
  <img src="screenshots/banner.webp" alt="Atlalat Hijaz Contracting: bilingual website and Payload CMS" width="100%" />
</a>

<h1>مؤسسة إطلالة الحجاز للمقاولات العامة<br/>Atlalat Hijaz Contracting</h1>

<p><b>Bilingual (Arabic-first RTL / English) website for a Saudi general contractor in Jeddah.<br/>Built on Next.js 16 and Payload CMS 3, with every piece of content editable from the dashboard.</b></p>

<p>
  <a href="https://itlalatalhijaz.com"><img src="https://img.shields.io/badge/Live%20Site-itlalatalhijaz.com-C0953E?style=for-the-badge&logo=googlechrome&logoColor=white" /></a>
  <img src="https://img.shields.io/badge/Status-In%20Production-22C55E?style=for-the-badge" />
</p>

<p>
  <img src="https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=nextdotjs&logoColor=white" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/Payload%20CMS-3-0b2b55?style=flat-square&logo=payloadcms&logoColor=white" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/PostgreSQL-16-4169E1?style=flat-square&logo=postgresql&logoColor=white" />
  <img src="https://img.shields.io/badge/Docker-Compose-2496ED?style=flat-square&logo=docker&logoColor=white" />
  <img src="https://img.shields.io/badge/i18n-AR%20(RTL)%20%2F%20EN-C0953E?style=flat-square" />
  <img src="https://img.shields.io/badge/SEO-JSON--LD%20%C2%B7%20hreflang%20%C2%B7%20Sitemap-4285F4?style=flat-square&logo=google&logoColor=white" />
</p>

<p>
  <a href="#-screenshots">Screenshots</a> ·
  <a href="#-features">Features</a> ·
  <a href="#️-what-the-dashboard-controls">Dashboard</a> ·
  <a href="#-seo">SEO</a> ·
  <a href="#-quick-start">Quick start</a> ·
  <a href="#-deployment">Deployment</a> ·
  <a href="#-author">Author</a>
</p>

</div>

---

## 📸 Screenshots

### Home: Arabic & English

| العربية (RTL, default) | English (LTR) |
| :---: | :---: |
| <img src="screenshots/desktop-home-ar.webp" alt="Home – Arabic" /> | <img src="screenshots/desktop-home-en.webp" alt="Home – English" /> |
| <img src="screenshots/desktop-services-ar.webp" alt="Services – Arabic" /> | <img src="screenshots/desktop-services-en.webp" alt="Services – English" /> |

### Home page sections

<table>
  <tr>
    <td width="50%"><img src="screenshots/desktop-about-section.webp" alt="About section" /></td>
    <td width="50%"><img src="screenshots/desktop-why-us.webp" alt="Why us section" /></td>
  </tr>
  <tr>
    <td align="center"><b>About</b>: “Your trusted partner from idea to delivery”</td>
    <td align="center"><b>Why us</b>: Precision · Safety · Commitment · Quality</td>
  </tr>
  <tr>
    <td width="50%"><img src="screenshots/desktop-sectors.webp" alt="Sectors" /></td>
    <td width="50%"><img src="screenshots/desktop-gallery.webp" alt="Work-site gallery" /></td>
  </tr>
  <tr>
    <td align="center"><b>Sectors</b>: residential, commercial, demolition & site prep</td>
    <td align="center"><b>“From our work sites” gallery</b>: real project photos with a full-screen viewer</td>
  </tr>
</table>

### Inner pages

<table>
  <tr>
    <td width="50%"><img src="screenshots/desktop-service-detail.webp" alt="Service detail" /></td>
    <td width="50%"><img src="screenshots/desktop-service-body.webp" alt="Service detail body" /></td>
  </tr>
  <tr>
    <td align="center"><b>Service page</b>: Arabic slug, breadcrumbs, quote and WhatsApp CTAs</td>
    <td align="center"><b>Service details</b>: scope checklist, process and a sticky “Need this service?” card</td>
  </tr>
  <tr>
    <td width="50%"><img src="screenshots/desktop-projects.webp" alt="Projects" /></td>
    <td width="50%"><img src="screenshots/desktop-blog.webp" alt="Blog article" /></td>
  </tr>
  <tr>
    <td align="center"><b>Projects</b>: portfolio and work photos</td>
    <td align="center"><b>Blog</b>: bilingual SEO guides with reading time</td>
  </tr>
  <tr>
    <td width="50%"><img src="screenshots/desktop-about.webp" alt="About page" /></td>
    <td width="50%"><img src="screenshots/desktop-contact.webp" alt="Contact / quote form" /></td>
  </tr>
  <tr>
    <td align="center"><b>About page</b></td>
    <td align="center"><b>Quote request form</b>: goes straight to the Leads CRM</td>
  </tr>
</table>

### Mobile

<p align="center">
  <img src="screenshots/mobile-showcase.webp" alt="Mobile – menu, Arabic home, English home" width="100%" />
  <br/><sub>Full-screen numbered menu · Arabic RTL home · English home, with floating WhatsApp and call buttons on every page</sub>
</p>

### Dashboard

<p align="center">
  <img src="screenshots/desktop-admin.webp" alt="Branded Payload admin" width="70%" />
  <br/><sub>Branded Payload admin at <code>/admin</code> (Arabic and English interface)</sub>
</p>

---

## ✨ Features

- **Arabic-first, fully bilingual.** Arabic (RTL) is the default locale and English (LTR) is a full second language. Language switching remembers the visitor's choice (`/` → `/ar`) and always lands on the translated page.
- **Everything editable.** Pages are built from drag-and-drop sections, and services, projects, blog posts, testimonials, header, footer, contact details and even **brand colours** are managed in Payload CMS.
- **Lead CRM.** Every quote request is saved to the dashboard with a status pipeline (new → contacted → visited → quoted → won) and one-tap **Call / WhatsApp / Email** actions, designed for following up from a phone.
- **Arabic SEO built in.** Arabic slugs, `hreflang`, canonical URLs, per-page meta with live Google preview, and a full JSON-LD graph (`GeneralContractor`, `Service`, `FAQPage`, `BlogPosting`…).
- **Real work photos.** Edited site photos are seeded into the media library with Arabic and English captions. Uploads are auto-converted to WebP with focal points.
- **Fast.** Statically generated pages with instant cache purge on save, `next/font` (IBM Plex Sans Arabic, Noto Kufi Arabic, Manrope), AVIF/WebP images, and no icon fonts or jQuery.
- **Secure by default.** The public form writes only through a server action, while the Leads API is closed to the public (`create: nobody`, read/update/delete for signed-in users only).
- **Production Docker stack.** App and Postgres containers behind an existing Caddy reverse proxy, deployed with a one-line `deploy.sh`.

---

## 🎛️ What the dashboard controls

| Dashboard section | What it controls |
| --- | --- |
| **الصفحات / Pages** | Any page is built from sections: Hero, Official data bar, Marquee, About, Services grid, Why us, Sectors, Projects, Process, Stats, Testimonials, CTA, FAQ, Contact form, Rich text, Latest articles, Page header. |
| **الخدمات / Services** | Each service gets its own SEO page (`/ar/services/...`) with icon, image, details, checklist, FAQs (→ Google FAQ rich results) and meta tags. |
| **المشاريع / Projects** | Portfolio with cover, gallery, category, location, year, client and area. Hidden until the first project is published. |
| **المدونة / Blog** | SEO articles (3 bilingual guides included). |
| **آراء العملاء / Testimonials** | Shown automatically once real ones are added. |
| **طلبات العملاء / Leads** | Quote requests with status tracking and Call / WhatsApp / Email actions. |
| **مكتبة الوسائط / Media** | Auto WebP conversion, focal point, alt text in both languages. |
| **إعدادات الموقع / Site settings** | Name, logos, phone/WhatsApp/email, address, service area, hours, map, official numbers (CR / VAT), socials, default SEO, Search Console / Bing verification, GA4 / GTM, **brand colours**, floating buttons. |
| **القائمة العلوية / Header** · **التذييل / Footer** | Top bar, menu links, highlighted button · about text, link columns, official data, copyright. |

**Editing English:** switch the locale selector at the top of any document from العربية to English. Untranslated fields fall back to Arabic.
**Headings:** a new line creates a line break, and `*asterisks*` colour words gold.

---

## 🏗️ Architecture

```mermaid
flowchart LR
    V([👤 Visitor]) -->|/ar · /en| PX[proxy.ts<br/>locale routing]
    PX --> FE["Next.js 16 frontend<br/>app/(frontend)/[locale]"]
    FE -->|Local API| P[(Payload CMS 3)]
    FE --> SEO[JSON-LD · hreflang<br/>sitemap.xml · robots.txt]
    V -->|Quote form| SA[Server action] --> L[(Leads)]

    A([🧑‍💼 Owner]) -->|/admin| P
    P --> DB[(PostgreSQL 16)]
    P --> M[Media<br/>WebP · focal point]
    P -->|afterChange hooks| RV[On-demand revalidation]
    RV --> FE
    L --> DB

    style FE fill:#0b2b55,stroke:#C0953E,color:#fff
    style P fill:#C0953E,stroke:#fff,color:#fff
    style DB fill:#061730,stroke:#C0953E,color:#fff
    style SEO fill:#1E3A8A,stroke:#fff,color:#fff
```

### Tech stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19 |
| CMS | Payload CMS 3 (Lexical editor, SEO plugin, AR/EN admin translations) |
| Database | PostgreSQL 16 (`@payloadcms/db-postgres`) |
| Language | TypeScript 5 |
| Images | sharp: WebP/AVIF, focal point |
| Icons | lucide-react |
| Hosting | Docker Compose on a VPS behind Caddy (HTTPS) |

### Project structure

```text
src/
  app/(frontend)/[locale]/     Public site: home, [slug] pages, services, projects, blog
  app/(payload)/               Payload admin + REST/GraphQL API
  app/sitemap.ts, robots.ts    SEO routes
  proxy.ts                     Language routing (/ → /ar, remembers visitor choice)
  payload.config.ts            CMS config: AR/EN localization, Postgres, SEO plugin
  collections/                 Pages, Services, Projects, Posts, Testimonials, Leads, Media, Users
  globals/                     Site settings, Header, Footer, UI labels
  blocks/config.ts             Page-builder section definitions
  components/blocks/           Section renderers
  components/admin/            Branded logo, welcome panel, lead Call/WhatsApp actions
  lib/seo.ts                   Metadata + JSON-LD builders
  i18n/config.ts               Locales + small UI strings
  seed/                        Bilingual starter content + real work photos
```

---

## 🔎 SEO

- Separate, indexable URLs per language: `/ar/...` and `/en/...`, with **Arabic slugs** (e.g. `/ar/services/مقاولات-البناء-والتشييد`)
- `hreflang` (`ar-SA`, `en`, `x-default` → Arabic), canonical URLs and translated-slug redirects
- Per-page meta title, description and share image, with a live Google preview in the dashboard
- **JSON-LD:** `GeneralContractor` (with CR/VAT, address, geo, socials), `WebSite`, `BreadcrumbList`, `Service`, `FAQPage`, `BlogPosting`
- `sitemap.xml` with language alternates, `robots.txt`, web manifest, Open Graph and Twitter cards

<details>
<summary><b>✅ Post-launch SEO checklist</b></summary>
<br/>

1. Set `NEXT_PUBLIC_SERVER_URL` to the real domain **before** building.
2. Create a **Google Business Profile**, then add its link and latitude/longitude in *Site settings → Contact*.
3. Verify in **Google Search Console** and **Bing Webmaster Tools**, then submit `/sitemap.xml`.
4. Replace remaining stock photos with real project photos and descriptive Arabic alt text.
5. Add real **projects**, **testimonials** and a **Stats** section.
6. Publish an Arabic article every 2–4 weeks that answers real customer questions.

</details>

---

## ⚡ Quick start

Requirements: **Node.js 20.9+** and **PostgreSQL** (Docker is the easiest way to run it).

```bash
npm install
cp .env.example .env          # set PAYLOAD_SECRET (openssl rand -hex 32)
docker compose up -d          # local PostgreSQL
npm run seed                  # bilingual starter content + admin user
npm run dev
```

| URL | What |
| --- | --- |
| http://localhost:3000/ar | Arabic site (default) |
| http://localhost:3000/en | English site |
| http://localhost:3000/admin | Dashboard |

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | PostgreSQL connection string |
| `PAYLOAD_SECRET` | Long random string |
| `NEXT_PUBLIC_SERVER_URL` | Public URL, used for canonicals, hreflang, sitemap and Open Graph |
| `SEED_ADMIN_EMAIL`, `SEED_ADMIN_PASSWORD` | Optional: admin user created by `npm run seed` |

Other scripts: `npm run generate:types`, `npm run typecheck`, `npm run images:download` (stock photos for missing services), `SEED_FORCE=1 npm run seed` (wipe content and re-seed).

---

## 🚀 Deployment

**Production (VPS + Docker).** `docker-compose.prod.yml` runs `itlalat-app` and `itlalat-db` (Postgres 16) on an internal network and joins an existing **Caddy** network for HTTPS. No host ports are published, and everything is prefixed `itlalat` so it never clashes with other projects on the server.

```bash
bash /opt/itlalatalhijaz/deploy.sh   # git pull + docker compose up -d --build
docker logs -f itlalat-app
```

Uploaded media lives in the `itlalat_media` volume, so back it up together with `itlalat_pgdata`.

**Migrations.** Run `npm run migrate:create` after schema changes and `npm run migrate` on deploy.

**Serverless alternative.** Use a managed Postgres (Neon, Supabase) and an S3 / Vercel Blob storage adapter for media.

---

## 👨‍💻 Author

<table>
  <tr>
    <td>
      <b>Engr. Aman Shah</b>: Full-Stack Developer &amp; Application Security Engineer<br/>
      Next.js · Laravel · Payload CMS · Odoo: secure, SEO-ready platforms for Saudi and GCC businesses<br/><br/>
      <a href="https://aman-portfolio-drab.vercel.app"><img src="https://img.shields.io/badge/Portfolio-0EA5E9?style=flat-square&logo=vercel&logoColor=white" /></a>
      <a href="https://www.linkedin.com/in/engr-amanshah/"><img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=flat-square&logo=linkedin&logoColor=white" /></a>
      <a href="https://github.com/EngAmanShah"><img src="https://img.shields.io/badge/GitHub-181717?style=flat-square&logo=github&logoColor=white" /></a>
      <a href="https://www.brandraize.com"><img src="https://img.shields.io/badge/BrandRaize-111827?style=flat-square&logo=googlechrome&logoColor=white" /></a>
    </td>
  </tr>
</table>

> 💼 Need a bilingual website with a CMS, local SEO and a lead pipeline for your business? [Let's talk](https://www.linkedin.com/in/engr-amanshah/).

---

<div align="center">
<sub>Built for <b>Atlalat Hijaz General Contracting Est.</b> · Jeddah, Saudi Arabia 🇸🇦<br/>
Content, brand and imagery © Atlalat Hijaz Contracting. Source code shared for portfolio purposes.</sub>
</div>

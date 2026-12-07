/**
 * Seeds the site with bilingual (AR/EN) starter content.
 *
 *   npm run seed            → only if the database is empty
 *   SEED_FORCE=1 npm run seed → wipes seeded collections and re-seeds
 */
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { getPayload, type Payload } from 'payload'
import config from '../payload.config'
import { GALLERY, IMAGES, L, POSTS, SERVICES, type ImageKey } from './content'
import { buildSite, PAGE_ORDER } from './pages'

type Loc = 'ar' | 'en'
type Any = Record<string, unknown>
const ctx = { disableRevalidate: true }

/* ── Bilingual helpers ─────────────────────────────────────────── */

const isPair = (v: unknown): v is { ar: unknown; en: unknown } =>
  !!v && typeof v === 'object' && !Array.isArray(v) && Object.keys(v).length === 2 && 'ar' in v && 'en' in v

function pick(v: unknown, l: Loc): unknown {
  if (isPair(v)) return v[l]
  if (Array.isArray(v)) return v.map((x) => pick(x, l))
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, pick(x, l)]))
  return v
}

/** Lay English values over the saved Arabic doc, keeping array/block row ids. */
function overlay(base: unknown, en: unknown): unknown {
  if (Array.isArray(en)) {
    const b = Array.isArray(base) ? base : []
    return en.map((item, i) => overlay(b[i], item))
  }
  if (en && typeof en === 'object' && !isLexical(en)) {
    const b = base && typeof base === 'object' && !Array.isArray(base) ? (base as Any) : {}
    const out: Any = { ...b }
    for (const [k, v] of Object.entries(en as Any)) out[k] = overlay(b[k], v)
    return out
  }
  return en
}
const isLexical = (v: object) => 'root' in v

function strip(doc: Any) {
  const { id: _id, createdAt: _c, updatedAt: _u, ...rest } = doc
  return rest
}

async function createBilingual(payload: Payload, collection: string, def: unknown) {
  const doc = (await payload.create({
    collection: collection as 'pages',
    locale: 'ar',
    data: pick(def, 'ar') as never,
    depth: 0,
    context: ctx,
  })) as unknown as Any
  await payload.update({
    collection: collection as 'pages',
    id: doc.id as number,
    locale: 'en',
    data: overlay(strip(doc), pick(def, 'en')) as never,
    depth: 0,
    context: ctx,
  })
  return doc as Any & { id: number | string }
}

async function updateGlobalBilingual(payload: Payload, slug: string, def: unknown) {
  const doc = (await payload.updateGlobal({
    slug: slug as 'header',
    locale: 'ar',
    data: pick(def, 'ar') as never,
    depth: 0,
    context: ctx,
  })) as unknown as Any
  const { id: _i, globalType: _g, createdAt: _c, updatedAt: _u, ...rest } = doc
  await payload.updateGlobal({
    slug: slug as 'header',
    locale: 'en',
    data: overlay(rest, pick(def, 'en')) as never,
    depth: 0,
    context: ctx,
  })
}

/* ── Media ─────────────────────────────────────────────────────── */

/**
 * Image source, in order:
 *  1. Your own photo: src/seed/images/<key>.(jpg|jpeg|png|webp)
 *  2. The same photo the original website used (downloaded)
 *  3. Offline fallback drawing: src/seed/images/fallback/<key>.jpg
 * Replace any image later from Dashboard → Media / Services / Pages.
 */
const IMAGE_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), 'images')
const MIME: Record<string, string> = { jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp' }

function localFile(dir: string, key: string) {
  for (const ext of Object.keys(MIME)) {
    const file = path.join(dir, `${key}.${ext}`)
    if (fs.existsSync(file)) return { data: fs.readFileSync(file), mimetype: MIME[ext], name: `${key}.${ext}` }
  }
  return null
}

async function loadImage(key: ImageKey): Promise<{ data: Buffer; mimetype: string; name: string; source: string } | null> {
  const own = localFile(IMAGE_DIR, key)
  if (own) return { ...own, source: 'your photo' }
  try {
    const res = await fetch(IMAGES[key].url)
    if (res.ok)
      return {
        data: Buffer.from(await res.arrayBuffer()),
        mimetype: res.headers.get('content-type') || 'image/jpeg',
        name: `${key}.jpg`,
        source: 'original website photo',
      }
  } catch {
    /* offline → fallback */
  }
  const fb = localFile(path.join(IMAGE_DIR, 'fallback'), key)
  return fb ? { ...fb, source: 'offline fallback' } : null
}

async function uploadImage(payload: Payload, key: ImageKey) {
  const img = IMAGES[key]
  const loaded = await loadImage(key)
  if (!loaded) {
    payload.logger.warn(`  ! no image for "${key}" — add it later from Media.`)
    return null
  }
  const { source, ...file } = loaded
  const doc = await payload.create({
    collection: 'media',
    locale: 'ar',
    data: { alt: img.alt.ar },
    file: { ...file, size: file.data.length },
    context: ctx,
  })
  await payload.update({ collection: 'media', id: doc.id, locale: 'en', data: { alt: img.alt.en }, context: ctx })
  payload.logger.info(`  ✓ image: ${key} (${source})`)
  return doc.id
}

/* ── Main ──────────────────────────────────────────────────────── */

async function seed() {
  const payload = await getPayload({ config })
  const force = process.env.SEED_FORCE === '1'

  const existing = await payload.count({ collection: 'pages' })
  if (existing.totalDocs > 0 && !force) {
    payload.logger.info('Database already has pages — skipping seed. Use SEED_FORCE=1 to wipe and re-seed.')
    process.exit(0)
  }

  if (force) {
    payload.logger.info('SEED_FORCE=1 → clearing content collections…')
    for (const c of ['pages', 'services', 'projects', 'posts', 'testimonials', 'media'] as const) {
      await payload.delete({ collection: c, where: { id: { exists: true } }, context: ctx })
    }
  }

  // Admin user
  const email = process.env.SEED_ADMIN_EMAIL
  const password = process.env.SEED_ADMIN_PASSWORD
  if (email && password) {
    const users = await payload.find({ collection: 'users', where: { email: { equals: email } }, limit: 1 })
    if (!users.docs.length) {
      await payload.create({ collection: 'users', data: { email, password, name: 'Admin', role: 'admin' } })
      payload.logger.info(`✓ admin user created: ${email}`)
    }
  }

  payload.logger.info('Uploading images…')
  const img: Partial<Record<ImageKey, number | string | null>> = {}
  for (const key of Object.keys(IMAGES) as ImageKey[]) img[key] = await uploadImage(payload, key)

  payload.logger.info('Uploading work gallery…')
  const galleryIds: unknown[] = []
  for (const [i, alt] of GALLERY.entries()) {
    const file = localFile(path.join(IMAGE_DIR, 'gallery'), String(i + 1).padStart(2, '0'))
    if (!file) continue
    const doc = await payload.create({
      collection: 'media',
      locale: 'ar',
      data: { alt: alt.ar },
      file: { ...file, size: file.data.length },
      context: ctx,
    })
    await payload.update({ collection: 'media', id: doc.id, locale: 'en', data: { alt: alt.en }, context: ctx })
    galleryIds.push(doc.id)
  }
  payload.logger.info(`  ✓ ${galleryIds.length} gallery photos`)

  payload.logger.info('Creating services…')
  const services: Record<string, unknown> = {}
  for (const s of SERVICES) {
    const doc = await createBilingual(payload, 'services', {
      title: s.title,
      slug: s.slug,
      excerpt: s.excerpt,
      icon: s.icon,
      image: img[s.image] ?? undefined,
      content: s.content,
      features: s.features.map((text) => ({ text })),
      faqs: s.faqs,
      order: s.order,
      meta: { title: L(s.meta.ar.title, s.meta.en.title), description: L(s.meta.ar.description, s.meta.en.description) },
    })
    services[s.key] = doc.id
  }

  payload.logger.info('Creating articles…')
  for (const p of POSTS) {
    await createBilingual(payload, 'posts', {
      title: p.title,
      slug: p.slug,
      excerpt: p.excerpt,
      coverImage: img[p.image] ?? undefined,
      content: p.content,
      publishedAt: new Date(Date.now() - p.daysAgo * 864e5).toISOString(),
      author: L('فريق مؤسسة إطلالة الحجاز', 'Atlalat Hijaz Team'),
    })
  }

  payload.logger.info('Creating pages…')
  const ids: Record<string, Record<string, unknown>> = { services, pages: {} }
  const { pages, globals } = buildSite({
    img: (k) => img[k] ?? undefined,
    R: (rel, key) => ({ __ref: [rel, key] }),
    gallery: () => galleryIds,
  })
  // Swap { __ref } placeholders for real ids once the target exists.
  const resolve = (v: unknown): unknown => {
    if (Array.isArray(v)) return v.map(resolve)
    if (v && typeof v === 'object') {
      if ('__ref' in v) {
        const [rel, key] = (v as { __ref: [string, string] }).__ref
        const id = ids[rel]?.[key]
        if (!id) throw new Error(`Missing reference ${rel}/${key}`)
        return id
      }
      if ('root' in v) return v
      return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, resolve(x)]))
    }
    return v
  }
  for (const key of PAGE_ORDER) {
    const doc = await createBilingual(payload, 'pages', resolve(pages[key]))
    ids.pages[key] = doc.id
    payload.logger.info(`  ✓ page: ${key}`)
  }

  payload.logger.info('Configuring globals…')
  for (const slug of ['site-settings', 'header', 'footer']) {
    await updateGlobalBilingual(payload, slug, resolve(globals[slug]))
  }

  payload.logger.info('✅ Seed complete. Open /admin to manage content, and /ar or /en to view the site.')
  process.exit(0)
}

// Awaited at top level: `payload run` exits as soon as this module finishes loading,
// so a floating promise would be killed before the seed does anything.
try {
  await seed()
} catch (e) {
  console.error(e)
  process.exit(1)
}

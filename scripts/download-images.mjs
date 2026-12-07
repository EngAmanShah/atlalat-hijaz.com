/**
 * Downloads the website's work photos into src/seed/images/ so they are
 * stored locally in the project (no hot-linking). Run once on a machine
 * with internet:   npm run images:download
 * Then:            SEED_FORCE=1 npm run seed   (or npm run seed on a fresh DB)
 *
 * All photos are free for commercial use under the Unsplash License.
 * Existing files are kept unless you pass --force.
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../src/seed/images')
const raw = (id, w = 2000) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=82`
const page = (slug) => `https://unsplash.com/photos/${slug}/download?force=true&w=2000`

const PHOTOS = {
  // Same photos as the original website
  hero: raw('1503387762-592deb58ef4e', 2400), //  construction site
  about: raw('1504917595217-d4dc5ebe6122'), //    engineer on site
  whyUs: raw('1541971875076-8f970d573be6', 2400), // concrete structure
  residential: raw('1600585154340-be6161a56a0c'), // modern villa
  commercial: raw('1487958449943-2429e8be8625'), //  commercial building
  interior: raw('1497366754035-f200968a6e72'), //    office interior
  // Service photos (real work)
  construction: page('construction-workers-with-shovels-on-site-Un-6cY9lYpA'), // crew working on site
  excavation: page('excavator-demolishing-a-building-with-debris-pile-pgkl6PXbKE4'), // demolition
  finishing: raw('1497366754035-f200968a6e72'), // interior finishing
  renovation: raw('1600585154340-be6161a56a0c'), // villa
  planning: raw('1504917595217-d4dc5ebe6122'), // engineer / supervision
  maintenance: raw('1487958449943-2429e8be8625'), // building
  // Spare: yellow excavator, if you prefer it for "excavation"
  excavator: page('heres-a-caption-for-the-image-an-excavator-is-ready-for-work-on-a-construction-site-Jrjhyhpo9Rw'),
}

const force = process.argv.includes('--force')
fs.mkdirSync(DIR, { recursive: true })
let ok = 0
for (const [key, url] of Object.entries(PHOTOS)) {
  const file = path.join(DIR, `${key}.jpg`)
  if (!force && fs.existsSync(file)) {
    console.log(`• ${key}.jpg exists — skipped`)
    continue
  }
  try {
    const res = await fetch(url, { redirect: 'follow' })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    fs.writeFileSync(file, Buffer.from(await res.arrayBuffer()))
    console.log(`✓ ${key}.jpg`)
    ok++
  } catch (e) {
    console.warn(`✗ ${key}: ${e.message}`)
  }
}
console.log(`\nDone — ${ok} photo(s) saved in src/seed/images/`)

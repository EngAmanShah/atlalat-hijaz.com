/**
 * Slugify that keeps Arabic letters (good for Arabic SEO) and Latin
 * letters/digits, strips diacritics/tatweel and punctuation.
 */
export function slugify(input: string): string {
  return input
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[ً-ٰٟـ]/g, '') // tashkeel + tatweel
    .replace(/[أإآ]/g, 'ا')
    .replace(/[\s_]+/g, '-')
    .replace(/[^a-z0-9ء-ي٠-٩-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 90)
}

/** Strips undefined values and escapes "<" so data can't break out of the script tag. */
export function JsonLd({ data }: { data: unknown }) {
  if (!data) return null
  const json = JSON.stringify(data, (_k, v) => (v === undefined || v === null || v === '' ? undefined : v)).replace(
    /</g,
    '\\u003c',
  )
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
}

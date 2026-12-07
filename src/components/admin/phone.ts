/** Normalises a Saudi phone number as typed by a visitor (05…, 5…, 9665…, +966…) to international digits. */
export function intlDigits(raw: string) {
  let d = raw.replace(/[^\d+]/g, '').replace(/^\+/, '').replace(/^00/, '')
  if (d.startsWith('05')) d = '966' + d.slice(1)
  else if (/^5\d{8}$/.test(d)) d = '966' + d
  return d
}

export const telHref = (raw: string) => `tel:+${intlDigits(raw)}`

export const waHref = (raw: string, text?: string) =>
  `https://wa.me/${intlDigits(raw)}${text ? `?text=${encodeURIComponent(text)}` : ''}`

'use client'

import { telHref, waHref } from './phone'

/** Leads list: the phone number is tappable (call), with a WhatsApp shortcut next to it. */
export default function PhoneCell({ cellData }: { cellData?: unknown }) {
  const phone = typeof cellData === 'string' ? cellData : ''
  if (!phone) return null
  const stop = (e: React.MouseEvent) => e.stopPropagation()
  return (
    <span className="phoneCell">
      <a href={telHref(phone)} onClick={stop} dir="ltr">
        {phone}
      </a>
      <a href={waHref(phone)} onClick={stop} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="phoneCell__wa">
        💬
      </a>
    </span>
  )
}

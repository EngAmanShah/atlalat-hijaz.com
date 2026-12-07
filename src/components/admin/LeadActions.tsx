'use client'

import { useFormFields, useTranslation } from '@payloadcms/ui'
import { telHref, waHref } from './phone'

/** One-tap Call / WhatsApp / Email buttons on a lead, for following up from a phone. */
export default function LeadActions() {
  const { i18n } = useTranslation()
  const phone = useFormFields(([fields]) => fields.phone?.value as string | undefined)
  const email = useFormFields(([fields]) => fields.email?.value as string | undefined)
  const name = useFormFields(([fields]) => fields.name?.value as string | undefined)
  const ar = i18n?.language !== 'en'

  if (!phone && !email) return null

  const greeting = ar
    ? `السلام عليكم ${name ?? ''}، معك إطلالة الحجاز للمقاولات بخصوص طلبك.`
    : `Hello ${name ?? ''}, this is Atlalat Hijaz Contracting regarding your request.`

  return (
    <div className="leadActions">
      {phone && (
        <a className="leadActions__btn leadActions__btn--call" href={telHref(phone)}>
          <span aria-hidden="true">📞</span>
          {ar ? 'اتصال' : 'Call'}
        </a>
      )}
      {phone && (
        <a
          className="leadActions__btn leadActions__btn--wa"
          href={waHref(phone, greeting)}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span aria-hidden="true">💬</span>
          {ar ? 'واتساب' : 'WhatsApp'}
        </a>
      )}
      {email && (
        <a className="leadActions__btn" href={`mailto:${email}`}>
          <span aria-hidden="true">✉️</span>
          {ar ? 'بريد' : 'Email'}
        </a>
      )}
    </div>
  )
}

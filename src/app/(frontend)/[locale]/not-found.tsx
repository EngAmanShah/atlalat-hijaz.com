'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { getDictionary, isLocale } from '@/i18n/config'
import { Icon } from '@/components/Icon'

export default function NotFound() {
  const seg = usePathname()?.split('/')[1]
  const locale = isLocale(seg) ? seg : 'ar'
  const d = getDictionary(locale)
  return (
    <section className="notFound">
      <div className="container notFound__inner">
        <span className="notFound__code" aria-hidden="true">
          404
        </span>
        <h1 className="h2">{d.notFoundTitle}</h1>
        <p>{d.notFoundText}</p>
        <Link href={`/${locale}`} className="btn btn--primary btn--lg">
          {d.backHome}
          <Icon name="ArrowRight" size={18} className="flipRtl" />
        </Link>
      </div>
    </section>
  )
}

import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'
import type { Dictionary, Locale } from '../i18n/config'
import { formatIntlPhone, mediaObj, resolveLink, telHref, waHref } from '../lib/links'
import type { FooterData, HeaderData, NavItem, SiteSettings } from '../lib/types'
import { Header, type NavLink } from './Header'
import { Icon } from './Icon'
import { SiteEffects } from './SiteEffects'
import { SocialIcon } from './SocialIcon'
import { socialLabel } from '../lib/social'

type Props = {
  locale: Locale
  settings: SiteSettings
  header: HeaderData
  footer: FooterData
  /** Interface labels from getLabels() (built-in defaults + dashboard edits) */
  labels: Dictionary
  children: ReactNode
}

/** Developer credit in the footer bottom bar (followed link to the agency site). */
const CREDIT = {
  url: 'https://brandraize.com',
  name: 'BrandRaize',
  text: { ar: 'تصميم وتطوير', en: 'Designed & developed by' },
} as const

/** Used only when "Company name in the other language" is empty in Site settings. */
const ALTERNATE_NAME_FALLBACK = {
  ar: 'Atlalat Hijaz General Contracting Establishment',
  en: 'مؤسسة إطلالة الحجاز للمقاولات العامة',
} as const

const toNav = (items: NavItem[] | null | undefined, locale: Locale): NavLink[] =>
  (items ?? [])
    .map((item) => {
      const r = resolveLink(item, locale)
      return r && item.label ? { href: r.href, label: item.label, external: r.external, newTab: r.newTab } : null
    })
    .filter(Boolean) as NavLink[]

export function OfficialData({ settings, labels: d, variant = 'list' }: { settings: SiteSettings; labels: Dictionary; variant?: 'list' | 'inline' }) {
  const rows = [
    [d.membership, settings.membershipNumber],
    [d.commercialRegister, settings.commercialRegister],
    [d.vatNumber, settings.vatNumber],
  ].filter(([, v]) => v) as [string, string][]
  if (!rows.length) return null
  return (
    <dl className={`officialData officialData--${variant}`}>
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd dir="ltr">{v}</dd>
        </div>
      ))}
    </dl>
  )
}

export function SocialLinks({ settings, className = 'socialLinks' }: { settings: SiteSettings; className?: string }) {
  const socials = settings.socials ?? []
  if (!socials.length) return null
  return (
    <ul className={className}>
      {socials.map((s, i) => (
        <li key={s.id ?? i}>
          <a href={s.url} target="_blank" rel="noopener noreferrer me" aria-label={socialLabel(s.platform)}>
            <SocialIcon name={s.platform} />
          </a>
        </li>
      ))}
    </ul>
  )
}

export function SiteShell({ locale, settings, header, footer, labels: d, children }: Props) {
  const alternateName = settings.alternateName?.trim() || ALTERNATE_NAME_FALLBACK[locale]
  const siteName = settings.siteName ?? ''
  const logo = mediaObj(settings.logo)?.url ?? '/brand/logo.png'
  const logoDark = mediaObj(settings.logoOnDark)?.url ?? '/brand/logo-white.png'
  const footerLogo = mediaObj(settings.logoOnDark)?.url ?? '/brand/logo-full-white.png'
  const phone = settings.phone ? { href: telHref(settings.phone)!, label: settings.phoneDisplay || settings.phone } : null
  const cta = resolveLink(header.cta, locale)
  const year = new Date().getFullYear()

  return (
    <>
      <a href="#main" className="skipLink">
        {d.skipToContent}
      </a>
      <div className="scrollProgress" id="scrollProgress" aria-hidden="true" />

      {header.topbar?.enabled !== false && (
        <div className="topbar">
          <div className="container topbar__inner">
            <span className="topbar__text">
              <Icon name="ShieldCheck" size={15} />
              {header.topbar?.text}
            </span>
            <div className="topbar__links">
              {settings.email && (
                <a href={`mailto:${settings.email}`} dir="ltr">
                  <Icon name="Mail" size={14} />
                  {settings.email}
                </a>
              )}
              {phone && (
                <a href={phone.href} dir="ltr">
                  <Icon name="Phone" size={14} />
                  {phone.label}
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      <Header
        locale={locale}
        siteName={siteName}
        logo={logo}
        logoOnDark={logoDark}
        nav={toNav(header.nav, locale)}
        cta={cta && header.cta?.label ? { href: cta.href, label: header.cta.label } : null}
        phone={phone}
        email={settings.email}
        whatsapp={
          settings.whatsapp
            ? { href: waHref(settings.whatsapp, d.form.waGreeting)!, label: formatIntlPhone(settings.whatsapp) }
            : null
        }
        socials={(settings.socials ?? []).map((s) => ({ platform: s.platform, url: s.url, label: socialLabel(s.platform) }))}
        tagline={settings.tagline}
        labels={{
          menu: d.menu,
          close: d.close,
          switchLanguage: d.switchLanguage,
          callUs: d.callUs,
          email: d.email,
          whatsapp: d.whatsapp,
          followUs: d.followUs,
        }}
      />

      <main id="main">{children}</main>

      <footer className="siteFooter">
        <div className="siteFooter__hatch" aria-hidden="true" />
        <div className="container">
          <div className="siteFooter__top">
            <div className="siteFooter__brand">
              <Link href={`/${locale}`} aria-label={siteName}>
                <Image src={footerLogo} alt={siteName} width={230} height={112} />
              </Link>
              {footer.about && <p>{footer.about}</p>}
              <SocialLinks settings={settings} />
            </div>

            {(footer.columns ?? []).map((col, i) => (
              <div className="siteFooter__col" key={col.id ?? i}>
                <h2 className="siteFooter__title">{col.title}</h2>
                <ul>
                  {toNav(col.links, locale).map((l, j) => (
                    <li key={j}>
                      {l.external ? (
                        <a href={l.href} target="_blank" rel="noopener noreferrer">
                          {l.label}
                        </a>
                      ) : (
                        <Link href={l.href}>{l.label}</Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="siteFooter__col siteFooter__contact">
              <h2 className="siteFooter__title">{d.contactUs}</h2>
              <ul>
                {phone && (
                  <li>
                    <Icon name="Phone" size={16} />
                    <a href={phone.href} dir="ltr">
                      {phone.label}
                    </a>
                  </li>
                )}
                {settings.email && (
                  <li>
                    <Icon name="Mail" size={16} />
                    <a href={`mailto:${settings.email}`} dir="ltr">
                      {settings.email}
                    </a>
                  </li>
                )}
                {(settings.address || settings.city) && (
                  <li>
                    <Icon name="MapPin" size={16} />
                    {settings.mapsUrl ? (
                      <a href={settings.mapsUrl} target="_blank" rel="noopener noreferrer">
                        {[settings.address, settings.city].filter(Boolean).join('، ')}
                      </a>
                    ) : (
                      <span>{[settings.address, settings.city].filter(Boolean).join(locale === 'ar' ? '، ' : ', ')}</span>
                    )}
                  </li>
                )}
                {settings.workingHours && (
                  <li>
                    <Icon name="Clock" size={16} />
                    <span>{settings.workingHours}</span>
                  </li>
                )}
              </ul>
            </div>
          </div>

          {footer.showOfficialData !== false &&
            (settings.membershipNumber || settings.commercialRegister || settings.vatNumber) && (
            <div className="siteFooter__legal">
              <OfficialData settings={settings} labels={d} variant="inline" />
            </div>
          )}

          <div className="siteFooter__bottom">
            <span>
              © {year} {footer.copyright || `${siteName}. ${d.allRights}`}
            </span>
            {footer.showAlternateName !== false && alternateName && (
              <span lang={locale === 'ar' ? 'en' : 'ar'}>{alternateName}</span>
            )}
            <span className="siteFooter__credit">
              {CREDIT.text[locale]}{' '}
              <a href={CREDIT.url} target="_blank" rel="noopener" lang="en" dir="ltr">
                {CREDIT.name}
              </a>
            </span>
          </div>
        </div>
      </footer>

      {settings.showFloatingButtons !== false && (
        <div className="floatingActions">
          {settings.whatsapp && (
            <a
              className="floatingActions__wa"
              href={waHref(settings.whatsapp, d.form.waGreeting)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={d.whatsapp}
            >
              <SocialIcon name="whatsapp" size={28} />
            </a>
          )}
          {phone && (
            <a className="floatingActions__call" href={phone.href} aria-label={d.callUs}>
              <Icon name="Phone" size={22} />
            </a>
          )}
        </div>
      )}
      <SiteEffects backToTopLabel={d.backToTop} />
    </>
  )
}

'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { localeMeta, otherLocale, type Locale } from '../i18n/config'
import { Icon } from './Icon'
import { SocialIcon } from './SocialIcon'

export type NavLink = { href: string; label: string; external?: boolean; newTab?: boolean }

type Props = {
  locale: Locale
  siteName: string
  logo: string
  logoOnDark: string
  nav: NavLink[]
  cta?: NavLink | null
  phone?: { href: string; label: string } | null
  email?: string | null
  whatsapp?: { href: string; label: string } | null
  socials?: { platform: string; url: string; label: string }[]
  tagline?: string | null
  labels: { menu: string; close: string; switchLanguage: string; callUs: string; email: string; whatsapp: string; followUs: string }
}

function swapLocale(pathname: string, to: Locale) {
  const parts = pathname.split('/')
  if (parts[1] === 'ar' || parts[1] === 'en') parts[1] = to
  else parts.splice(1, 0, to)
  return parts.join('/') || `/${to}`
}

export function LanguageSwitch({ locale, label, className }: { locale: Locale; label: string; className?: string }) {
  const pathname = usePathname() || `/${locale}`
  const target = otherLocale(locale)
  const fallback = swapLocale(pathname, target)

  const onClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    document.cookie = `NEXT_LOCALE=${target}; path=/; max-age=31536000; samesite=lax`
    // Pages publish exact translations via <link rel="alternate" hreflang>,
    // which handles translated slugs (e.g. /ar/services/بناء ↔ /en/services/construction).
    const alt = document.querySelector<HTMLLinkElement>(
      `link[rel="alternate"][hreflang="${localeMeta[target].hreflang}"]`,
    )
    if (alt?.href) {
      e.preventDefault()
      const url = new URL(alt.href)
      window.location.assign(url.pathname + window.location.hash)
    }
  }

  return (
    <a
      href={fallback}
      hrefLang={localeMeta[target].hreflang}
      lang={target}
      onClick={onClick}
      className={className ?? 'langSwitch'}
      aria-label={label}
    >
      <Icon name="Globe" size={17} />
      <span>{label}</span>
    </a>
  )
}

function NavAnchor({ item, className, onClick, children }: { item: NavLink; className?: string; onClick?: () => void; children: React.ReactNode }) {
  return item.external ? (
    <a href={item.href} className={className} target={item.newTab ? '_blank' : undefined} rel="noopener noreferrer">
      {children}
    </a>
  ) : (
    <Link href={item.href} className={className} onClick={onClick}>
      {children}
    </Link>
  )
}

export function Header({
  locale,
  siteName,
  logo,
  logoOnDark,
  nav,
  cta,
  phone,
  email,
  whatsapp,
  socials = [],
  tagline,
  labels,
}: Props) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const pathname = usePathname()
  const closeRef = useRef<HTMLButtonElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    let last = window.scrollY
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        const y = window.scrollY
        setScrolled(y > 24)
        setHidden(y > 520 && y > last + 4)
        if (y < last - 4) setHidden(false)
        last = y
        ticking = false
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    document.body.classList.toggle('menuOpen', open)
    if (open) closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const isActive = (href: string) => {
    if (!pathname || href.startsWith('#')) return false
    if (href === `/${locale}`) return pathname === href
    return pathname.startsWith(href)
  }
  const close = () => setOpen(false)

  return (
    <>
      <header className={`siteHeader${scrolled ? ' isScrolled' : ''}${hidden && !open ? ' isHidden' : ''}`}>
        <div className="siteHeader__inner container">
          <Link href={`/${locale}`} className="siteHeader__brand" aria-label={siteName}>
            <Image src={logo} alt={siteName} width={305} height={56} priority />
          </Link>

          <nav className="mainNav" aria-label={labels.menu}>
            <ul>
              {nav.map((item, i) => (
                <li key={i}>
                  <NavAnchor item={item} className={isActive(item.href) ? 'isActive' : undefined}>
                    {item.label}
                  </NavAnchor>
                </li>
              ))}
            </ul>
          </nav>

          <div className="siteHeader__actions">
            <LanguageSwitch locale={locale} label={labels.switchLanguage} />
            {cta && (
              <Link href={cta.href} className="btn btn--primary btn--sm siteHeader__cta">
                {cta.label}
              </Link>
            )}
            <button
              ref={toggleRef}
              type="button"
              className="menuToggle"
              aria-expanded={open}
              aria-controls="site-drawer"
              aria-label={labels.menu}
              onClick={() => setOpen(true)}
            >
              <span className="menuToggle__bars" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* ── Mobile / tablet drawer ─────────────────────────────── */}
      <div className={`drawer${open ? ' isOpen' : ''}`} aria-hidden={!open}>
        <div className="drawer__backdrop" onClick={close} />
        <aside
          id="site-drawer"
          className="drawer__panel"
          role="dialog"
          aria-modal="true"
          aria-label={labels.menu}
          // Keeps links out of the tab order while closed
          inert={!open ? true : undefined}
        >
          <div className="drawer__hatch" aria-hidden="true" />
          <div className="drawer__top">
            <Link href={`/${locale}`} onClick={close} aria-label={siteName} className="drawer__logo">
              <Image src={logoOnDark} alt={siteName} width={230} height={42} />
            </Link>
            <button ref={closeRef} type="button" className="drawer__close" aria-label={labels.close} onClick={close}>
              <Icon name="X" size={22} />
            </button>
          </div>

          <nav className="drawer__nav" aria-label={labels.menu}>
            <ol>
              {nav.map((item, i) => (
                <li key={i} style={{ ['--i' as string]: i }}>
                  <NavAnchor item={item} className={isActive(item.href) ? 'isActive' : undefined} onClick={close}>
                    <span className="drawer__num">{String(i + 1).padStart(2, '0')}</span>
                    <span className="drawer__label">{item.label}</span>
                    <Icon name="ArrowRight" size={20} className="flipRtl drawer__arrow" />
                  </NavAnchor>
                </li>
              ))}
            </ol>
          </nav>

          <div className="drawer__bottom">
            {cta && (
              <Link href={cta.href} className="btn btn--accent btn--lg drawer__cta" onClick={close}>
                {cta.label}
                <Icon name="ArrowRight" size={18} className="flipRtl" />
              </Link>
            )}

            <ul className="drawer__contact">
              {phone && (
                <li>
                  <a href={phone.href}>
                    <Icon name="Phone" size={18} />
                    <span>
                      <small>{labels.callUs}</small>
                      <b dir="ltr">{phone.label}</b>
                    </span>
                  </a>
                </li>
              )}
              {whatsapp && (
                <li>
                  <a href={whatsapp.href} target="_blank" rel="noopener noreferrer">
                    <SocialIcon name="whatsapp" size={18} />
                    <span>
                      <small>{labels.whatsapp}</small>
                      <b dir="ltr">{whatsapp.label}</b>
                    </span>
                  </a>
                </li>
              )}
              {email && (
                <li className="drawer__contactWide">
                  <a href={`mailto:${email}`}>
                    <Icon name="Mail" size={18} />
                    <span>
                      <small>{labels.email}</small>
                      <b dir="ltr">{email}</b>
                    </span>
                  </a>
                </li>
              )}
            </ul>

            <div className="drawer__foot">
              <LanguageSwitch locale={locale} label={labels.switchLanguage} className="langSwitch langSwitch--dark" />
              {!!socials.length && (
                <ul className="socialLinks" aria-label={labels.followUs}>
                  {socials.map((s) => (
                    <li key={s.url}>
                      <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                        <SocialIcon name={s.platform} size={16} />
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            {tagline && <p className="drawer__tagline">{tagline}</p>}
          </div>
        </aside>
      </div>
    </>
  )
}

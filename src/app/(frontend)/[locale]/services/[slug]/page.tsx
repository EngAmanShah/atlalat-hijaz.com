import type { Metadata } from 'next'
import Link from 'next/link'
import { isLocale } from '@/i18n/config'
import { FaqList, PageHero, RenderBlocks } from '@/components/blocks'
import { SectionHead } from '@/components/ui'
import { Icon } from '@/components/Icon'
import { JsonLd } from '@/components/JsonLd'
import { RichText } from '@/components/RichText'
import { ServiceCard } from '@/components/cards'
import { getAllSlugs, getServices, getSettings, getLabels } from '@/lib/data'
import { telHref, waHref } from '@/lib/links'
import { docPath } from '@/lib/paths'
import { homeCrumb, loadDocOrRedirect, localizedPaths, resolveLocale, type SlugParams } from '@/lib/routing'
import { breadcrumbSchema, buildMetadata, faqSchema, serviceSchema } from '@/lib/seo'
import type { Service } from '@/lib/types'

export const revalidate = 3600

export async function generateStaticParams() {
  try {
    const docs = await getAllSlugs('services')
    return docs.flatMap((d) =>
      typeof d.slug === 'object' ? Object.entries(d.slug).map(([locale, slug]) => ({ locale, slug })) : [],
    )
  } catch {
    return []
  }
}

export async function generateMetadata({ params }: { params: SlugParams }): Promise<Metadata> {
  const { locale, slug } = await params
  if (!isLocale(locale)) return {}
  const service = await loadDocOrRedirect<Service>('services', locale, slug)
  const [settings, paths] = await Promise.all([getSettings(locale), localizedPaths('services', service.id)])
  const city = settings.city ? (locale === 'ar' ? ` في ${settings.city}` : ` in ${settings.city}`) : ''
  return buildMetadata({
    locale,
    settings,
    title: `${service.title}${city}`,
    description: service.excerpt,
    image: service.image,
    meta: service.meta,
    paths,
  })
}

export default async function ServicePage({ params }: { params: SlugParams }) {
  const locale = await resolveLocale(params)
  const { slug } = await params
  const d = await getLabels(locale)
  const service = await loadDocOrRedirect<Service>('services', locale, slug)
  const [settings, all] = await Promise.all([getSettings(locale), getServices(locale)])

  const url = docPath('services', service.slug, locale)
  const crumbs = [(await homeCrumb(locale)), { label: d.services, href: `/${locale}/services` }, { label: service.title, href: url }]
  const related = all.filter((s) => s.id !== service.id).slice(0, 3)
  const faqs = service.faqs ?? []
  const wa = waHref(settings.whatsapp, `${d.form.waGreeting} — ${service.title}`)

  return (
    <>
      <PageHero eyebrow={d.services} title={service.title} description={service.excerpt} image={service.image} crumbs={crumbs}>
        <div className="hero__actions">
          <a href="#contact" className="btn btn--accent btn--lg">
            {d.requestQuote}
            <Icon name="ArrowRight" size={18} className="flipRtl" />
          </a>
          {wa && (
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn--glass btn--lg">
              {d.whatsapp}
            </a>
          )}
        </div>
      </PageHero>

      <section className="section detail">
        <div className="container detail__grid">
          <article className="detail__main" data-reveal>
            <RichText data={service.content} />
            {!!service.features?.length && (
              <div className="featureBox">
                <h2 className="h3">{d.serviceIncludes}</h2>
                <ul className="checkList checkList--boxed">
                  {service.features.map((f, i) => (
                    <li key={f.id ?? i}>
                      <Icon name="Check" size={16} strokeWidth={2.4} />
                      {f.text}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </article>

          <aside className="detail__aside">
            <div className="asideCard asideCard--dark">
              <Icon name={service.icon || 'HardHat'} size={36} />
              <h2 className="h3">{d.needHelp}</h2>
              <p>{d.needHelpText}</p>
              <a href="#contact" className="btn btn--accent">
                {d.requestQuote}
              </a>
              {settings.phone && (
                <a href={telHref(settings.phone)} className="btn btn--glass" dir="ltr">
                  <Icon name="Phone" size={17} />
                  {settings.phoneDisplay || settings.phone}
                </a>
              )}
            </div>
            <nav className="asideCard" aria-label={d.allServices}>
              <h2 className="h4">{d.allServices}</h2>
              <ul className="asideList">
                {all.map((s) => (
                  <li key={s.id}>
                    <Link href={docPath('services', s.slug, locale)} aria-current={s.id === service.id ? 'page' : undefined}>
                      <Icon name={s.icon} size={18} />
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
        </div>
      </section>

      {!!faqs.length && (
        <section className="section faq faq--tinted">
          <div className="container faq__grid">
            <div className="faq__head">
              <span className="eyebrow">{d.faq}</span>
              <h2 className="h2">{service.title}</h2>
            </div>
            <FaqList items={faqs} />
          </div>
        </section>
      )}

      {!!related.length && (
        <section className="section services">
          <div className="container">
            <SectionHead eyebrow={d.relatedServices} heading={d.relatedServicesHeading} />
            <div className="serviceGrid">
              {related.map((s, i) => (
                <ServiceCard key={s.id} service={s} index={i} locale={locale} dict={d} />
              ))}
            </div>
          </div>
        </section>
      )}

      <RenderBlocks
        blocks={[{ blockType: 'contact', eyebrow: d.requestQuote, heading: d.needHelp, description: d.needHelpText }]}
        ctx={{ locale, dict: d, settings, data: { services: all, projects: [], posts: [], testimonials: [] } }}
      />

      <JsonLd data={serviceSchema({ name: service.title, description: service.excerpt, url, image: service.image, settings, locale })} />
      <JsonLd data={breadcrumbSchema(crumbs)} />
      {faqs.length > 0 && <JsonLd data={faqSchema(faqs)} />}
    </>
  )
}

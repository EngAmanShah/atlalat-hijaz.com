import type { Metadata } from 'next'
import Link from 'next/link'
import { isLocale } from '@/i18n/config'
import { PageHero, RenderBlocks } from '@/components/blocks'
import { Icon } from '@/components/Icon'
import { JsonLd } from '@/components/JsonLd'
import { RichText } from '@/components/RichText'
import { categoryLabel } from '@/components/cards'
import { Media } from '@/components/ui'
import { getAllSlugs, getServices, getSettings, getLabels } from '@/lib/data'
import { mediaObj } from '@/lib/links'
import { docPath } from '@/lib/paths'
import { homeCrumb, loadDocOrRedirect, localizedPaths, resolveLocale, type SlugParams } from '@/lib/routing'
import { breadcrumbSchema, buildMetadata } from '@/lib/seo'
import type { Project, Service } from '@/lib/types'

export const revalidate = 3600

export async function generateStaticParams() {
  try {
    const docs = await getAllSlugs('projects')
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
  const project = await loadDocOrRedirect<Project>('projects', locale, slug)
  const [settings, paths] = await Promise.all([getSettings(locale), localizedPaths('projects', project.id)])
  return buildMetadata({ locale, settings, title: project.title, description: project.excerpt, image: project.coverImage, meta: project.meta, paths })
}

export default async function ProjectPage({ params }: { params: SlugParams }) {
  const locale = await resolveLocale(params)
  const { slug } = await params
  const d = await getLabels(locale)
  const project = await loadDocOrRedirect<Project>('projects', locale, slug)
  const [settings, services] = await Promise.all([getSettings(locale), getServices(locale)])
  const url = docPath('projects', project.slug, locale)
  const crumbs = [(await homeCrumb(locale)), { label: d.projects, href: `/${locale}/projects` }, { label: project.title, href: url }]

  const facts = [
    { icon: 'Layers', label: d.category, value: categoryLabel(project.category, locale) },
    { icon: 'MapPin', label: d.location, value: project.location },
    { icon: 'Calendar', label: d.year, value: project.year },
    { icon: 'Users', label: d.client, value: project.client },
    { icon: 'Ruler', label: d.area, value: project.area },
  ].filter((f) => f.value)

  const delivered = (project.services ?? []).filter((s): s is Service => !!s && typeof s === 'object')
  const gallery = (project.gallery ?? []).map(mediaObj).filter(Boolean)

  return (
    <>
      <PageHero eyebrow={d.projects} title={project.title} description={project.excerpt} image={project.coverImage} crumbs={crumbs} />

      {!!facts.length && (
        <section className="factsBar">
          <dl className="container factsBar__inner">
            {facts.map((f) => (
              <div key={f.label}>
                <Icon name={f.icon} size={22} />
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      <section className="section detail">
        <div className="container detail__grid">
          <article className="detail__main" data-reveal>
            <RichText data={project.content} />
            {!!gallery.length && (
              <>
                <h2 className="h3">{d.gallery}</h2>
                <div className="gallery">
                  {gallery.map((m, i) => (
                    <figure key={m!.id ?? i}>
                      <Media media={m} sizes="(max-width: 700px) 100vw, 40vw" />
                    </figure>
                  ))}
                </div>
              </>
            )}
          </article>
          {!!delivered.length && (
            <aside className="detail__aside">
              <nav className="asideCard" aria-label={d.services}>
                <h2 className="h4">{d.services}</h2>
                <ul className="asideList">
                  {delivered.map((s) => (
                    <li key={s.id}>
                      <Link href={docPath('services', s.slug, locale)}>
                        <Icon name={s.icon} size={18} />
                        {s.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>
          )}
        </div>
      </section>

      <RenderBlocks
        blocks={[{ blockType: 'contact', eyebrow: d.requestQuote, heading: d.needHelp, description: d.needHelpText }]}
        ctx={{ locale, dict: d, settings, data: { services, projects: [], posts: [], testimonials: [] } }}
      />
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  )
}

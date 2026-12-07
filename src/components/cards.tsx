import Link from 'next/link'
import type { Dictionary, Locale } from '../i18n/config'
import { PROJECT_CATEGORIES } from '../lib/categories'
import { docPath } from '../lib/paths'
import { mediaObj } from '../lib/links'
import type { Post, Project, Service } from '../lib/types'
import { Icon } from './Icon'
import { Media } from './ui'

export const categoryLabel = (value: string | null | undefined, locale: Locale) =>
  PROJECT_CATEGORIES.find((c) => c.value === value)?.[locale] ?? ''

export const formatDate = (iso: string | null | undefined, locale: Locale) =>
  iso
    ? new Intl.DateTimeFormat(locale === 'ar' ? 'ar-SA-u-ca-gregory-nu-latn' : 'en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }).format(new Date(iso))
    : ''

export function ServiceCard({
  service,
  index,
  locale,
  dict,
  showImage = true,
}: {
  service: Service
  index: number
  locale: Locale
  dict: Dictionary
  showImage?: boolean
}) {
  const href = docPath('services', service.slug, locale)
  const hasImage = showImage && !!mediaObj(service.image)
  const num = (
    <span className="serviceCard__num" aria-hidden="true">
      {String(index + 1).padStart(2, '0')}
    </span>
  )
  const icon = (
    <span className="serviceCard__icon">
      <Icon name={service.icon || 'HardHat'} size={30} />
    </span>
  )
  return (
    <article
      className={`serviceCard${hasImage ? ' serviceCard--media' : ''}`}
      data-reveal
      style={{ ['--d' as string]: `${(index % 3) * 80}ms` }}
    >
      {hasImage ? (
        <div className="serviceCard__media">
          <div className="serviceCard__img">
            <Media media={service.image} sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 400px" />
          </div>
          {num}
          {icon}
        </div>
      ) : (
        <>
          {num}
          {icon}
        </>
      )}
      <div className="serviceCard__body">
        <h3 className="serviceCard__title">
          <Link href={href} className="stretched">
            {service.title}
          </Link>
        </h3>
        {service.excerpt && <p>{service.excerpt}</p>}
        <span className="serviceCard__more">
          {dict.viewDetails}
          <Icon name="ArrowRight" size={17} className="flipRtl" />
        </span>
      </div>
    </article>
  )
}

export function ProjectCard({ project, locale, index = 0 }: { project: Project; locale: Locale; index?: number }) {
  const href = docPath('projects', project.slug, locale)
  return (
    <article className="projectCard" data-reveal style={{ ['--d' as string]: `${(index % 3) * 80}ms` }}>
      <div className="projectCard__media">
        <Media media={project.coverImage} sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" />
      </div>
      <div className="projectCard__body">
        <span className="projectCard__meta">
          {[categoryLabel(project.category, locale), project.location, project.year].filter(Boolean).join(' · ')}
        </span>
        <h3>
          <Link href={href} className="stretched">
            {project.title}
          </Link>
        </h3>
      </div>
      <span className="projectCard__arrow" aria-hidden="true">
        <Icon name="ArrowUpRight" size={22} className="flipRtl" />
      </span>
    </article>
  )
}

export function PostCard({ post, locale, dict, index = 0 }: { post: Post; locale: Locale; dict: Dictionary; index?: number }) {
  const href = docPath('posts', post.slug, locale)
  return (
    <article className="postCard" data-reveal style={{ ['--d' as string]: `${(index % 3) * 80}ms` }}>
      <div className="postCard__media">
        {post.coverImage ? (
          <Media media={post.coverImage} sizes="(max-width: 700px) 100vw, 33vw" />
        ) : (
          <div className="postCard__placeholder" aria-hidden="true" />
        )}
      </div>
      <div className="postCard__body">
        <time dateTime={post.publishedAt ?? undefined}>{formatDate(post.publishedAt, locale)}</time>
        <h3>
          <Link href={href} className="stretched">
            {post.title}
          </Link>
        </h3>
        {post.excerpt && <p>{post.excerpt}</p>}
        <span className="textLink">
          {dict.readMore}
          <Icon name="ArrowRight" size={16} className="flipRtl" />
        </span>
      </div>
    </article>
  )
}

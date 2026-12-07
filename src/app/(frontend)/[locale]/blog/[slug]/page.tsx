import type { Metadata } from 'next'
import { isLocale } from '@/i18n/config'
import { PageHero, RenderBlocks } from '@/components/blocks'
import { JsonLd } from '@/components/JsonLd'
import { RichText, richTextToPlain } from '@/components/RichText'
import { PostCard, formatDate } from '@/components/cards'
import { Media, SectionHead } from '@/components/ui'
import { getAllSlugs, getPosts, getServices, getSettings, getLabels } from '@/lib/data'
import { mediaObj } from '@/lib/links'
import { docPath } from '@/lib/paths'
import { homeCrumb, loadDocOrRedirect, localizedPaths, resolveLocale, type SlugParams } from '@/lib/routing'
import { articleSchema, breadcrumbSchema, buildMetadata } from '@/lib/seo'
import type { Post } from '@/lib/types'

export const revalidate = 3600

export async function generateStaticParams() {
  try {
    const docs = await getAllSlugs('posts')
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
  const post = await loadDocOrRedirect<Post>('posts', locale, slug)
  const [settings, paths] = await Promise.all([getSettings(locale), localizedPaths('posts', post.id)])
  return buildMetadata({
    locale,
    settings,
    title: post.title,
    description: post.excerpt,
    image: post.coverImage,
    meta: post.meta,
    paths,
    type: 'article',
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt,
  })
}

export default async function PostPage({ params }: { params: SlugParams }) {
  const locale = await resolveLocale(params)
  const { slug } = await params
  const d = await getLabels(locale)
  const post = await loadDocOrRedirect<Post>('posts', locale, slug)
  const [settings, posts, services] = await Promise.all([getSettings(locale), getPosts(locale, 4), getServices(locale)])
  const url = docPath('posts', post.slug, locale)
  const crumbs = [(await homeCrumb(locale)), { label: d.blog, href: `/${locale}/blog` }, { label: post.title, href: url }]
  const words = richTextToPlain(post.content).split(' ').length
  const minutes = Math.max(1, Math.round(words / 200))
  const more = posts.filter((p) => p.id !== post.id).slice(0, 3)

  return (
    <>
      <PageHero eyebrow={d.blog} title={post.title} description={post.excerpt} crumbs={crumbs}>
        <p className="pageHero__meta">
          <time dateTime={post.publishedAt ?? undefined}>{formatDate(post.publishedAt, locale)}</time>
          <span aria-hidden="true">•</span>
          <span>
            {minutes} {d.minRead}
          </span>
          {post.author && (
            <>
              <span aria-hidden="true">•</span>
              <span>{post.author}</span>
            </>
          )}
        </p>
      </PageHero>

      <section className="section article">
        <div className="container container--narrow">
          {mediaObj(post.coverImage) && (
            <figure className="article__cover">
              <Media media={post.coverImage} fill={false} priority sizes="(max-width: 900px) 100vw, 820px" />
            </figure>
          )}
          <RichText data={post.content} />
        </div>
      </section>

      {!!more.length && (
        <section className="section posts posts--tinted">
          <div className="container">
            <SectionHead eyebrow={d.allPosts} heading={d.morePostsHeading} />
            <div className="postGrid">
              {more.map((p, i) => (
                <PostCard key={p.id} post={p} locale={locale} dict={d} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      <RenderBlocks
        blocks={[{ blockType: 'contact', eyebrow: d.requestQuote, heading: d.needHelp, description: d.needHelpText }]}
        ctx={{ locale, dict: d, settings, data: { services, projects: [], posts: [], testimonials: [] } }}
      />
      <JsonLd
        data={articleSchema({
          title: post.title,
          description: post.excerpt,
          url,
          image: post.coverImage,
          publishedAt: post.publishedAt,
          updatedAt: post.updatedAt,
          author: post.author,
          locale,
        })}
      />
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  )
}

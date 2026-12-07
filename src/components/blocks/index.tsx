import Image from 'next/image'
import type { Dictionary, Locale } from '../../i18n/config'
import { formatIntlPhone, mediaObj, waHref } from '../../lib/links'
import type { Block, BlockData, LinkData, MediaRef, SiteSettings } from '../../lib/types'
import { PostCard, ProjectCard, ServiceCard } from '../cards'
import { Breadcrumbs, type Crumb } from '../Breadcrumbs'
import { ContactForm } from '../ContactForm'
import { GalleryGrid } from '../GalleryGrid'
import { HeroSlider } from '../HeroSlider'
import { Icon } from '../Icon'
import { RichText } from '../RichText'
import { OfficialData, SocialLinks } from '../SiteShell'
import { CMSLink, Media, RichHeading, SectionHead, plainHeading } from '../ui'

export type BlockCtx = {
  locale: Locale
  dict: Dictionary
  settings: SiteSettings
  data: BlockData
  breadcrumbs?: Crumb[]
  /** On listing routes (/projects, /blog) show an empty-state instead of hiding. */
  listing?: boolean
  /** Page also has a photo gallery — no need for an empty projects box. */
  hasGallery?: boolean
}

type B<T> = { block: Block & T; ctx: BlockCtx; index: number }

type IconCard = { id?: string; icon?: string | null; title: string; text?: string | null }
type TextItem = { id?: string; text: string }
type Common = { eyebrow?: string | null; heading?: string | null; description?: string | null }

/* ── Hero ──────────────────────────────────────────────────────── */

function Hero({
  block,
  ctx,
  index,
}: B<Common & { variant?: string; slides?: MediaRef[]; image?: MediaRef; primary?: LinkData; secondary?: LinkData; assurances?: TextItem[]; highlights?: IconCard[] }>) {
  if (block.variant !== 'overlay') return <HeroSplit block={block} ctx={ctx} index={index} />
  const H = index === 0 ? 'h1' : 'h2'
  return (
    <section className="hero" id={block.anchor || undefined}>
      <div className="hero__bg" aria-hidden="true">
        {mediaObj(block.image) && <Media media={block.image} priority sizes="100vw" />}
      </div>
      <div className="hero__shade" aria-hidden="true" />
      <div className="hero__grid" aria-hidden="true" />
      <div className="hero__side" aria-hidden="true">
        <span>ATLALAT HIJAZ</span>
        <b>CONTRACTING EST.</b>
      </div>
      <Image className="hero__stamp" src="/brand/mark-white.png" alt="" width={600} height={191} aria-hidden="true" />

      <div className="container hero__content">
        {block.eyebrow && (
          <span className="hero__eyebrow">
            <Icon name="ShieldCheck" size={16} />
            {block.eyebrow}
          </span>
        )}
        <H className="hero__title">
          <RichHeading text={block.heading} />
        </H>
        {block.description && <p className="hero__lead">{block.description}</p>}
        <div className="hero__actions">
          <CMSLink link={block.primary} locale={ctx.locale} className="btn btn--accent btn--lg" arrow />
          <CMSLink link={block.secondary} locale={ctx.locale} className="btn btn--glass btn--lg" />
        </div>
        {!!block.assurances?.length && (
          <ul className="hero__assurances">
            {block.assurances.map((a, i) => (
              <li key={a.id ?? i}>
                <Icon name="CircleCheck" size={18} />
                {a.text}
              </li>
            ))}
          </ul>
        )}
      </div>

      {!!block.highlights?.length && (
        <div className="container hero__highlights">
          {block.highlights.map((h, i) => (
            <div key={h.id ?? i} className="hero__highlight">
              <Icon name={h.icon} size={28} />
              <div>
                <b>{h.title}</b>
                {h.text && <span>{h.text}</span>}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

function HeroSplit({
  block,
  ctx,
  index,
}: B<Common & { slides?: MediaRef[]; image?: MediaRef; primary?: LinkData; secondary?: LinkData; assurances?: TextItem[]; highlights?: IconCard[] }>) {
  const H = index === 0 ? 'h1' : 'h2'
  const slides = [...(block.slides ?? []), ...(block.slides?.length ? [] : [block.image])]
    .map(mediaObj)
    .filter((m): m is NonNullable<ReturnType<typeof mediaObj>> => !!m)
    .map((m) => ({
      url: m.url!,
      alt: m.alt ?? '',
      width: m.width ?? 1600,
      height: m.height ?? 1280,
      position: m.focalX != null && m.focalY != null ? `${m.focalX}% ${m.focalY}%` : undefined,
    }))
  return (
    <section className="heroSplit" id={block.anchor || undefined}>
      <div className="heroSplit__pattern" aria-hidden="true" />
      <div className="container heroSplit__grid">
        <div className="heroSplit__text">
          {block.eyebrow && (
            <span className="heroSplit__eyebrow">
              <Icon name="ShieldCheck" size={16} />
              {block.eyebrow}
            </span>
          )}
          <H className="heroSplit__title">
            <RichHeading text={block.heading} />
          </H>
          {block.description && <p className="heroSplit__lead">{block.description}</p>}
          <div className="hero__actions">
            <CMSLink link={block.primary} locale={ctx.locale} className="btn btn--primary btn--lg" arrow />
            <CMSLink link={block.secondary} locale={ctx.locale} className="btn btn--accent btn--lg" />
          </div>
          {!!block.assurances?.length && (
            <ul className="heroSplit__assurances">
              {block.assurances.map((a, i) => (
                <li key={a.id ?? i}>
                  <Icon name="CircleCheck" size={18} />
                  {a.text}
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="heroSplit__media">
          <span className="heroSplit__arc" aria-hidden="true" />
          {slides.length ? <HeroSlider slides={slides} label={plainHeading(block.heading)} /> : null}
          <Image className="heroSplit__mark" src="/brand/mark.png" alt="" width={120} height={133} aria-hidden="true" />
        </div>
      </div>
      {!!block.highlights?.length && (
        <div className="container heroSplit__highlights">
          {block.highlights.map((h, i) => (
            <div key={h.id ?? i} className="heroSplit__highlight">
              <span>
                <Icon name={h.icon} size={26} />
              </span>
              <div>
                <b>{h.title}</b>
                {h.text && <small>{h.text}</small>}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

/* ── Page header (inner pages) ─────────────────────────────────── */

function PageHeader({ block, ctx }: B<Common & { title?: string | null; image?: MediaRef }>) {
  return <PageHero eyebrow={block.eyebrow} title={block.title} description={block.description} image={block.image} crumbs={ctx.breadcrumbs} anchor={block.anchor} />
}

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  crumbs,
  anchor,
  children,
}: {
  eyebrow?: string | null
  title?: string | null
  description?: string | null
  image?: MediaRef
  crumbs?: Crumb[]
  anchor?: string | null
  children?: React.ReactNode
}) {
  return (
    <section className="pageHero" id={anchor || undefined}>
      {mediaObj(image) && (
        <div className="pageHero__bg" aria-hidden="true">
          <Media media={image} priority sizes="100vw" />
        </div>
      )}
      <div className="pageHero__shade" aria-hidden="true" />
      <div className="hero__grid" aria-hidden="true" />
      <div className="container pageHero__inner">
        {crumbs && <Breadcrumbs items={crumbs} />}
        {eyebrow && <span className="eyebrow eyebrow--light">{eyebrow}</span>}
        <h1 className="pageHero__title">
          <RichHeading text={title} />
        </h1>
        {description && <p className="pageHero__lead">{description}</p>}
        {children}
      </div>
    </section>
  )
}

/* ── Official data bar ─────────────────────────────────────────── */

function TrustBar({ block, ctx }: B<Common>) {
  const s = ctx.settings
  const items = [
    { icon: 'BadgeCheck', label: ctx.dict.membership, value: s.membershipNumber },
    { icon: 'ClipboardCheck', label: ctx.dict.commercialRegister, value: s.commercialRegister },
    { icon: 'Landmark', label: ctx.dict.vatNumber, value: s.vatNumber },
  ].filter((i) => i.value)
  if (!items.length) return null
  return (
    <section className="trustBar" id={block.anchor || undefined}>
      <div className="container trustBar__inner" data-reveal>
        <div className="trustBar__intro">
          {block.eyebrow && <span>{block.eyebrow}</span>}
          {block.heading && <b>{block.heading}</b>}
        </div>
        {items.map((it) => (
          <div className="trustBar__item" key={it.label}>
            <Icon name={it.icon} size={26} />
            <div>
              <b dir="ltr">{it.value}</b>
              <small>{it.label}</small>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ── Marquee ───────────────────────────────────────────────────── */

function Marquee({ block }: B<{ items?: TextItem[] }>) {
  const items = block.items ?? []
  if (!items.length) return null
  const row = (k: string) => (
    <div className="marquee__row" aria-hidden={k === 'b' ? true : undefined} key={k}>
      {items.map((it, i) => (
        <span key={`${k}${i}`}>
          {it.text}
          <i aria-hidden="true" />
        </span>
      ))}
    </div>
  )
  return (
    <div className="marquee" id={block.anchor || undefined}>
      <div className="marquee__track">
        {row('a')}
        {row('b')}
      </div>
    </div>
  )
}

/* ── About ─────────────────────────────────────────────────────── */

function About({
  block,
  ctx,
}: B<Common & { lead?: string; body?: string; image?: MediaRef; badge?: string; checks?: TextItem[]; quote?: string; link?: LinkData }>) {
  return (
    <section className="section about" id={block.anchor || undefined}>
      <div className="container about__grid">
        <div className="about__media" data-reveal>
          <div className="about__frame" aria-hidden="true" />
          <div className="about__img">
            <Media media={block.image} sizes="(max-width: 900px) 100vw, 50vw" />
          </div>
          {block.badge && (
            <div className="about__badge">
              <Icon name="ShieldCheck" size={30} />
              <span>{block.badge}</span>
            </div>
          )}
          <div className="about__hatch" aria-hidden="true" />
        </div>
        <div className="about__text" data-reveal style={{ ['--d' as string]: '120ms' }}>
          {block.eyebrow && <span className="eyebrow">{block.eyebrow}</span>}
          <h2 className="h2">
            <RichHeading text={block.heading} />
          </h2>
          {block.lead && <p className="lead">{block.lead}</p>}
          {block.body && <p className="muted">{block.body}</p>}
          {!!block.checks?.length && (
            <ul className="checkList">
              {block.checks.map((c, i) => (
                <li key={c.id ?? i}>
                  <Icon name="Check" size={16} strokeWidth={2.4} />
                  {c.text}
                </li>
              ))}
            </ul>
          )}
          {block.quote && (
            <blockquote className="about__quote">
              <Icon name="Quote" size={26} />
              <p>{block.quote}</p>
            </blockquote>
          )}
          <CMSLink link={block.link} locale={ctx.locale} className="textLink" arrow />
        </div>
      </div>
    </section>
  )
}

/* ── Services ──────────────────────────────────────────────────── */

function ServicesGrid({
  block,
  ctx,
}: B<Common & { mode?: string; services?: unknown[]; limit?: number; cardStyle?: string; link?: LinkData }>) {
  let services = ctx.data.services
  if (block.mode === 'selected' && Array.isArray(block.services)) {
    const picked = block.services.filter((s): s is (typeof services)[number] => !!s && typeof s === 'object')
    if (picked.length) services = picked
  }
  services = services.slice(0, block.limit || 6)
  if (!services.length) return null
  return (
    <section className="section services" id={block.anchor || undefined}>
      <span className="watermark" aria-hidden="true">
        {ctx.dict.servicesWatermark}
      </span>
      <div className="container">
        <SectionHead eyebrow={block.eyebrow} heading={block.heading} description={block.description} />
        <div className="serviceGrid">
          {services.map((s, i) => (
            <ServiceCard key={s.id} service={s} index={i} locale={ctx.locale} dict={ctx.dict} showImage={block.cardStyle !== 'icon'} />
          ))}
        </div>
        {block.link?.label && (
          <div className="sectionFoot">
            <CMSLink link={block.link} locale={ctx.locale} className="btn btn--outline" arrow />
          </div>
        )}
      </div>
    </section>
  )
}

/* ── Why us ────────────────────────────────────────────────────── */

function WhyUs({ block }: B<Common & { image?: MediaRef; reasons?: IconCard[] }>) {
  return (
    <section className="whyUs" id={block.anchor || undefined}>
      {mediaObj(block.image) && (
        <div className="whyUs__bg" aria-hidden="true">
          <Media media={block.image} sizes="100vw" />
        </div>
      )}
      <div className="whyUs__shade" aria-hidden="true" />
      <div className="container whyUs__inner">
        <SectionHead eyebrow={block.eyebrow} heading={block.heading} description={block.description} light />
        <div className="whyUs__grid">
          {(block.reasons ?? []).map((r, i) => (
            <div className="whyUs__item" key={r.id ?? i} data-reveal style={{ ['--d' as string]: `${i * 90}ms` }}>
              <span className="whyUs__num">{String(i + 1).padStart(2, '0')}</span>
              <Icon name={r.icon} size={34} />
              <b>{r.title}</b>
              {r.text && <p>{r.text}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── Sectors ───────────────────────────────────────────────────── */

function Sectors({
  block,
  ctx,
}: B<Common & { items?: { id?: string; image?: MediaRef; label?: string; title: string; text?: string; link?: LinkData }[]; link?: LinkData }>) {
  const items = block.items ?? []
  return (
    <section className="section sectors" id={block.anchor || undefined}>
      <div className="container">
        <SectionHead eyebrow={block.eyebrow} heading={block.heading} description={block.description} />
        <div className="sectorGrid">
          {items.map((it, i) => (
            <article className="sectorCard" key={it.id ?? i} data-reveal style={{ ['--d' as string]: `${i * 90}ms` }}>
              <Media media={it.image} sizes="(max-width: 800px) 100vw, 40vw" />
              <div className="sectorCard__body">
                <span className="sectorCard__num">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  {it.label && <small>{it.label}</small>}
                  <h3>{it.title}</h3>
                  {it.text && <p>{it.text}</p>}
                </div>
                {it.link && (it.link.url || it.link.reference) ? (
                  <CMSLink link={{ ...it.link, label: it.title }} locale={ctx.locale} className="stretched sectorCard__link" ariaLabel={it.title}>
                    <Icon name="ArrowUpRight" size={22} className="flipRtl" />
                  </CMSLink>
                ) : null}
              </div>
            </article>
          ))}
        </div>
        {block.link?.label && (
          <div className="sectionFoot">
            <CMSLink link={block.link} locale={ctx.locale} className="btn btn--outline" arrow />
          </div>
        )}
      </div>
    </section>
  )
}

/* ── Projects ──────────────────────────────────────────────────── */

function ProjectsGrid({ block, ctx }: B<Common & { limit?: number; featuredOnly?: boolean; link?: LinkData }>) {
  let projects = ctx.data.projects
  if (block.featuredOnly) projects = projects.filter((p) => p.featured)
  projects = projects.slice(0, block.limit || 6)
  if (!projects.length && (!ctx.listing || ctx.hasGallery)) return null
  return (
    <section className="section projects" id={block.anchor || undefined}>
      <div className="container">
        <SectionHead eyebrow={block.eyebrow} heading={block.heading} description={block.description} />
        {projects.length ? (
          <div className="projectGrid">
            {projects.map((p, i) => (
              <ProjectCard key={p.id} project={p} locale={ctx.locale} index={i} />
            ))}
          </div>
        ) : (
          <EmptyState text={ctx.dict.noProjects} />
        )}
        {block.link?.label && projects.length > 0 && (
          <div className="sectionFoot">
            <CMSLink link={block.link} locale={ctx.locale} className="btn btn--outline" arrow />
          </div>
        )}
      </div>
    </section>
  )
}

function EmptyState({ text }: { text: string }) {
  return (
    <div className="emptyState">
      <Icon name="Construction" size={40} />
      <p>{text}</p>
    </div>
  )
}

/* ── Work gallery ──────────────────────────────────────────────── */

function Gallery({
  block,
  ctx,
}: B<Common & { images?: MediaRef[]; limit?: number; featureFirst?: boolean; link?: LinkData }>) {
  let photos = (block.images ?? [])
    .map(mediaObj)
    .filter((m): m is NonNullable<ReturnType<typeof mediaObj>> => !!m)
    .map((m) => ({ url: m.url!, alt: m.alt ?? '', width: m.width ?? 1600, height: m.height ?? 1200 }))
  if (block.limit) photos = photos.slice(0, block.limit)
  if (!photos.length) return null
  return (
    <section className="section gallerySection" id={block.anchor || undefined}>
      <div className="container">
        <SectionHead eyebrow={block.eyebrow} heading={block.heading} description={block.description} />
        <GalleryGrid
          photos={photos}
          featureFirst={block.featureFirst !== false}
          labels={{ close: ctx.dict.close, prev: ctx.dict.prevPhoto, next: ctx.dict.nextPhoto, open: ctx.dict.openPhoto }}
        />
        {block.link?.label && (
          <div className="sectionFoot">
            <CMSLink link={block.link} locale={ctx.locale} className="btn btn--outline" arrow />
          </div>
        )}
      </div>
    </section>
  )
}

/* ── Process ───────────────────────────────────────────────────── */

function Process({ block }: B<Common & { steps?: IconCard[] }>) {
  const steps = block.steps ?? []
  return (
    <section className="section process" id={block.anchor || undefined}>
      <div className="container">
        <SectionHead eyebrow={block.eyebrow} heading={block.heading} description={block.description} align="center" />
        <ol className="steps" style={{ ['--n' as string]: steps.length }}>
          {steps.map((s, i) => (
            <li className="step" key={s.id ?? i} data-reveal style={{ ['--d' as string]: `${i * 110}ms` }}>
              <span className="step__icon">
                <Icon name={s.icon} size={30} />
                <b>{String(i + 1).padStart(2, '0')}</b>
              </span>
              <h3>{s.title}</h3>
              {s.text && <p>{s.text}</p>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ── Stats ─────────────────────────────────────────────────────── */

function Stats({ block }: B<Common & { items?: { id?: string; value: number; prefix?: string; suffix?: string; label: string }[] }>) {
  const items = block.items ?? []
  if (!items.length) return null
  return (
    <section className="stats" id={block.anchor || undefined}>
      <div className="container">
        <SectionHead eyebrow={block.eyebrow} heading={block.heading} align="center" light />
        <dl className="stats__grid">
          {items.map((s, i) => (
            <div key={s.id ?? i} data-reveal style={{ ['--d' as string]: `${i * 90}ms` }}>
              <dt>{s.label}</dt>
              <dd>
                {s.prefix}
                {new Intl.NumberFormat('en').format(s.value)}
                <span>{s.suffix}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

/* ── Testimonials ──────────────────────────────────────────────── */

function Testimonials({ block, ctx }: B<Common & { limit?: number }>) {
  const items = ctx.data.testimonials.slice(0, block.limit || 6)
  if (!items.length) return null
  return (
    <section className="section testimonials" id={block.anchor || undefined}>
      <div className="container">
        <SectionHead eyebrow={block.eyebrow} heading={block.heading} align="center" />
        <div className="testimonialGrid">
          {items.map((t, i) => (
            <figure className="testimonial" key={t.id} data-reveal style={{ ['--d' as string]: `${(i % 3) * 90}ms` }}>
              <div className="testimonial__stars" aria-label={`${t.rating ?? 5}/5`}>
                {Array.from({ length: Number(t.rating ?? 5) }).map((_, j) => (
                  <Icon key={j} name="Star" size={16} />
                ))}
              </div>
              <blockquote>{t.quote}</blockquote>
              <figcaption>
                <b>{t.name}</b>
                {t.role && <span>{t.role}</span>}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── CTA ───────────────────────────────────────────────────────── */

function Cta({ block, ctx }: B<Common & { primary?: LinkData; secondary?: LinkData }>) {
  return (
    <section className="cta" id={block.anchor || undefined}>
      <div className="cta__hatch" aria-hidden="true" />
      <Image className="cta__mark" src="/brand/mark.png" alt="" width={600} height={191} aria-hidden="true" />
      <div className="container cta__inner" data-reveal>
        <div>
          {block.eyebrow && <span className="cta__eyebrow">{block.eyebrow}</span>}
          <h2 className="h2">
            <RichHeading text={block.heading} />
          </h2>
          {block.description && <p>{block.description}</p>}
        </div>
        <div className="cta__actions">
          <CMSLink link={block.primary} locale={ctx.locale} className="btn btn--dark btn--lg" arrow />
          <CMSLink link={block.secondary} locale={ctx.locale} className="btn btn--outlineDark btn--lg" />
        </div>
      </div>
    </section>
  )
}

/* ── FAQ ───────────────────────────────────────────────────────── */

export function FaqList({ items, name = 'faq' }: { items: { id?: string; question: string; answer: string }[]; name?: string }) {
  return (
    <div className="faqList">
      {items.map((q, i) => (
        <details key={q.id ?? i} name={name} open={i === 0}>
          <summary>
            <span>{q.question}</span>
            <i aria-hidden="true" />
          </summary>
          <div className="faqList__answer">
            <p>{q.answer}</p>
          </div>
        </details>
      ))}
    </div>
  )
}

function Faq({ block }: B<Common & { items?: { id?: string; question: string; answer: string }[] }>) {
  const items = block.items ?? []
  if (!items.length) return null
  return (
    <section className="section faq" id={block.anchor || undefined}>
      <div className="container faq__grid">
        <div className="faq__head" data-reveal>
          {block.eyebrow && <span className="eyebrow">{block.eyebrow}</span>}
          <h2 className="h2">
            <RichHeading text={block.heading} />
          </h2>
          {block.description && <p className="muted">{block.description}</p>}
        </div>
        <div data-reveal style={{ ['--d' as string]: '120ms' }}>
          <FaqList items={items} name={`faq-${block.id ?? 'x'}`} />
        </div>
      </div>
    </section>
  )
}

/* ── Contact ───────────────────────────────────────────────────── */

function Contact({ block, ctx }: B<Common & { showOfficialData?: boolean; showSocial?: boolean; showMap?: boolean }>) {
  const s = ctx.settings
  const d = ctx.dict
  return (
    <section className="section contact" id={block.anchor || 'contact'}>
      <div className="contact__hatch" aria-hidden="true" />
      <div className="container contact__grid">
        <div className="contact__info" data-reveal>
          {block.eyebrow && <span className="eyebrow eyebrow--light">{block.eyebrow}</span>}
          <h2 className="h2">
            <RichHeading text={block.heading} />
          </h2>
          {block.description && <p className="contact__lead">{block.description}</p>}

          <ul className="contactList">
            {s.phone && (
              <li>
                <a href={`tel:${s.phone.replace(/[^\d+]/g, '')}`}>
                  <Icon name="Phone" size={20} />
                  <span>
                    <small>{d.callUs}</small>
                    <b dir="ltr">{s.phoneDisplay || s.phone}</b>
                  </span>
                </a>
              </li>
            )}
            {s.whatsapp && (
              <li>
                <a href={waHref(s.whatsapp, d.form.waGreeting)} target="_blank" rel="noopener noreferrer">
                  <Icon name="MessagesSquare" size={20} />
                  <span>
                    <small>{d.whatsapp}</small>
                    <b dir="ltr">{formatIntlPhone(s.whatsapp)}</b>
                  </span>
                </a>
              </li>
            )}
            {s.email && (
              <li>
                <a href={`mailto:${s.email}`}>
                  <Icon name="Mail" size={20} />
                  <span>
                    <small>{d.email}</small>
                    <b dir="ltr">{s.email}</b>
                  </span>
                </a>
              </li>
            )}
            {(s.areaServed || s.city) && (
              <li>
                <div>
                  <Icon name="MapPin" size={20} />
                  <span>
                    <small>{d.location}</small>
                    <b>{s.areaServed || s.city}</b>
                  </span>
                </div>
              </li>
            )}
          </ul>

          {block.showOfficialData !== false && <OfficialData settings={s} labels={d} />}
          {block.showSocial !== false && !!s.socials?.length && (
            <div className="contact__social">
              <span>{d.followUs}</span>
              <SocialLinks settings={s} />
            </div>
          )}
        </div>

        <div className="contact__formWrap" data-reveal style={{ ['--d' as string]: '120ms' }}>
          <ContactForm
            locale={ctx.locale}
            services={ctx.data.services.map((x) => x.title)}
            whatsapp={s.whatsapp ?? undefined}
            labels={d.form}
          />
        </div>
      </div>
      {block.showMap && s.mapEmbedUrl && (
        <div className="container contact__map">
          <iframe src={s.mapEmbedUrl} title={d.location} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
      )}
    </section>
  )
}

/* ── Rich text ─────────────────────────────────────────────────── */

function Content({ block }: B<{ content?: unknown; narrow?: boolean }>) {
  return (
    <section className="section contentBlock" id={block.anchor || undefined}>
      <div className={`container${block.narrow !== false ? ' container--narrow' : ''}`}>
        <RichText data={block.content as never} />
      </div>
    </section>
  )
}

/* ── Posts ─────────────────────────────────────────────────────── */

function PostsGrid({ block, ctx }: B<Common & { limit?: number; link?: LinkData }>) {
  const posts = ctx.data.posts.slice(0, block.limit || 3)
  if (!posts.length && !ctx.listing) return null
  return (
    <section className="section posts" id={block.anchor || undefined}>
      <div className="container">
        <SectionHead eyebrow={block.eyebrow} heading={block.heading} description={block.description} />
        {posts.length ? (
          <div className="postGrid">
            {posts.map((p, i) => (
              <PostCard key={p.id} post={p} locale={ctx.locale} dict={ctx.dict} index={i} />
            ))}
          </div>
        ) : (
          <EmptyState text={ctx.dict.noPosts} />
        )}
        {block.link?.label && posts.length > 0 && (
          <div className="sectionFoot">
            <CMSLink link={block.link} locale={ctx.locale} className="btn btn--outline" arrow />
          </div>
        )}
      </div>
    </section>
  )
}

/* ── Registry ──────────────────────────────────────────────────── */

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const registry: Record<string, (p: B<any>) => React.ReactNode> = {
  hero: Hero,
  pageHeader: PageHeader,
  trustBar: TrustBar,
  marquee: Marquee,
  about: About,
  servicesGrid: ServicesGrid,
  whyUs: WhyUs,
  sectors: Sectors,
  projectsGrid: ProjectsGrid,
  gallery: Gallery,
  process: Process,
  stats: Stats,
  testimonials: Testimonials,
  cta: Cta,
  faq: Faq,
  contact: Contact,
  content: Content,
  postsGrid: PostsGrid,
}

export function RenderBlocks({ blocks, ctx }: { blocks?: Block[] | null; ctx: BlockCtx }) {
  return (
    <>
      {(blocks ?? []).map((block, index) => {
        const Cmp = registry[block.blockType]
        return Cmp ? <Cmp key={block.id ?? index} block={block} ctx={ctx} index={index} /> : null
      })}
    </>
  )
}

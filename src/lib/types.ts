/**
 * Light-weight shapes for the data the frontend reads from Payload.
 * (Run `npm run generate:types` for the full generated types in
 * src/payload-types.ts.)
 */
import type { RoutedCollection } from './paths'

export type ID = string | number

export type MediaDoc = {
  id?: ID
  url?: string | null
  alt?: string | null
  caption?: string | null
  width?: number | null
  height?: number | null
  focalX?: number | null
  focalY?: number | null
}

export type MediaRef = MediaDoc | ID | null | undefined

export type LinkData = {
  label?: string | null
  type?: 'custom' | 'reference' | null
  newTab?: boolean | null
  url?: string | null
  reference?: {
    relationTo: RoutedCollection
    value: ID | { id?: ID; slug?: string | null }
  } | null
}

export type Meta = {
  title?: string | null
  description?: string | null
  image?: MediaRef
  noIndex?: boolean | null
}

export type RichTextData = { root?: { children?: unknown[] } } | null | undefined

export type FaqItem = { id?: string; question: string; answer: string }

export type Service = {
  id: ID
  title: string
  slug: string
  excerpt?: string | null
  icon?: string | null
  image?: MediaRef
  content?: RichTextData
  features?: { id?: string; text: string }[] | null
  faqs?: FaqItem[] | null
  meta?: Meta
  updatedAt?: string
}

export type Project = {
  id: ID
  title: string
  slug: string
  excerpt?: string | null
  coverImage?: MediaRef
  gallery?: MediaRef[] | null
  content?: RichTextData
  category?: string | null
  year?: string | null
  location?: string | null
  client?: string | null
  area?: string | null
  services?: (Service | ID)[] | null
  featured?: boolean | null
  meta?: Meta
  updatedAt?: string
}

export type Post = {
  id: ID
  title: string
  slug: string
  excerpt?: string | null
  coverImage?: MediaRef
  content?: RichTextData
  publishedAt?: string | null
  author?: string | null
  meta?: Meta
  updatedAt?: string
}

export type Testimonial = { id: ID; name: string; role?: string | null; quote: string; rating?: string | null }

export type Block = { id?: string; blockType: string; anchor?: string | null; [key: string]: unknown }

export type Page = { id: ID; title: string; slug: string; layout?: Block[] | null; meta?: Meta; updatedAt?: string }

export type SiteSettings = {
  siteName?: string | null
  tagline?: string | null
  alternateName?: string | null
  homePage?: Page | ID | null
  servicesPage?: Page | ID | null
  projectsPage?: Page | ID | null
  blogPage?: Page | ID | null
  logo?: MediaRef
  logoOnDark?: MediaRef
  phone?: string | null
  phoneDisplay?: string | null
  whatsapp?: string | null
  email?: string | null
  city?: string | null
  region?: string | null
  address?: string | null
  areaServed?: string | null
  workingHours?: string | null
  latitude?: number | null
  longitude?: number | null
  mapsUrl?: string | null
  mapEmbedUrl?: string | null
  membershipNumber?: string | null
  commercialRegister?: string | null
  vatNumber?: string | null
  socials?: { id?: string; platform: string; url: string }[] | null
  defaultTitle?: string | null
  titleSuffix?: string | null
  defaultDescription?: string | null
  ogImage?: MediaRef
  googleVerification?: string | null
  bingVerification?: string | null
  gaId?: string | null
  gtmId?: string | null
  noIndex?: boolean | null
  primaryColor?: string | null
  accentColor?: string | null
  darkColor?: string | null
  showFloatingButtons?: boolean | null
}

export type NavItem = LinkData & { id?: string }

export type HeaderData = {
  topbar?: { enabled?: boolean | null; text?: string | null } | null
  nav?: NavItem[] | null
  cta?: LinkData | null
}

export type FooterData = {
  about?: string | null
  columns?: { id?: string; title: string; links?: NavItem[] | null }[] | null
  showOfficialData?: boolean | null
  copyright?: string | null
  showAlternateName?: boolean | null
}

/** Data some blocks need from other collections, fetched once per page. */
export type BlockData = {
  services: Service[]
  projects: Project[]
  posts: Post[]
  testimonials: Testimonial[]
}

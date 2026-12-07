import type { ID, SiteSettings } from './types'

export const idOf = (ref: unknown): ID | null =>
  ref && typeof ref === 'object' && 'id' in ref ? ((ref as { id: ID }).id ?? null) : ((ref as ID) ?? null)

export type SpecialPage = 'home' | 'services' | 'projects' | 'blog'

/** Pages wired to fixed routes in Site Settings. */
export function specialPageIds(s: SiteSettings): Record<SpecialPage, ID | null> {
  return {
    home: idOf(s.homePage),
    services: idOf(s.servicesPage),
    projects: idOf(s.projectsPage),
    blog: idOf(s.blogPage),
  }
}

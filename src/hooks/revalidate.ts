import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  GlobalAfterChangeHook,
  PayloadRequest,
} from 'payload'

/**
 * Pages are statically cached (ISR). Whenever an editor saves anything in
 * the dashboard we purge the whole site cache so the change is live
 * immediately — simple and safe for a site of this size.
 */
async function purge(req: PayloadRequest, context?: Record<string, unknown>) {
  if (context?.disableRevalidate) return
  try {
    const { revalidatePath } = await import('next/cache')
    revalidatePath('/', 'layout')
  } catch {
    // Not running inside Next.js (e.g. seed script) — nothing to purge.
    req.payload.logger.debug('Skipped revalidation (outside Next.js runtime)')
  }
}

export const revalidateAfterChange: CollectionAfterChangeHook = async ({ doc, req, context }) => {
  await purge(req, context)
  return doc
}

export const revalidateAfterDelete: CollectionAfterDeleteHook = async ({ doc, req, context }) => {
  await purge(req, context)
  return doc
}

export const revalidateGlobal: GlobalAfterChangeHook = async ({ doc, req, context }) => {
  await purge(req, context)
  return doc
}

export const revalidateHooks = {
  afterChange: [revalidateAfterChange],
  afterDelete: [revalidateAfterDelete],
}

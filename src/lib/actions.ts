'use server'

import { getPayloadClient } from './data'

type Result = { ok: boolean; errors?: Record<string, string> }

const clean = (v: FormDataEntryValue | null, max = 2000) => String(v ?? '').trim().slice(0, max)

/** Saves a quote request from the website form into the "Leads" collection. */
export async function submitLead(fd: FormData): Promise<Result> {
  // Bots fill the hidden honeypot field — pretend success, store nothing.
  if (clean(fd.get('company'))) return { ok: true }

  const name = clean(fd.get('name'), 120)
  const phoneRaw = clean(fd.get('phone'), 30)
  const phone = phoneRaw.replace(/[\s()-]/g, '')
  const email = clean(fd.get('email'), 160)

  const errors: Record<string, string> = {}
  if (name.length < 2) errors.name = 'invalidName'
  // Saudi mobile: 05XXXXXXXX, 5XXXXXXXX, +9665XXXXXXXX, 009665XXXXXXXX (also accepts landlines/intl ≥ 9 digits)
  if (!/^(\+|00)?\d{9,15}$/.test(phone)) errors.phone = 'invalidPhone'
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'invalidEmail'
  if (Object.keys(errors).length) return { ok: false, errors }

  try {
    const payload = await getPayloadClient()
    await payload.create({
      collection: 'leads',
      overrideAccess: true,
      data: {
        name,
        phone,
        email: email || undefined,
        city: clean(fd.get('city'), 80),
        service: clean(fd.get('service'), 160),
        message: clean(fd.get('message')),
        visitorLocale: clean(fd.get('locale'), 5),
        sourcePage: clean(fd.get('sourcePage'), 300),
        status: 'new',
      },
    })
    return { ok: true }
  } catch (error) {
    console.error('[submitLead]', error)
    return { ok: false }
  }
}

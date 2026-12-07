'use client'

import { usePathname } from 'next/navigation'
import { useState, useTransition } from 'react'
import { getDictionary, type Dictionary, type Locale } from '../i18n/config'
import { submitLead } from '../lib/actions'
import { Icon } from './Icon'
import { SocialIcon } from './SocialIcon'

type Props = { locale: Locale; services: string[]; whatsapp?: string; labels?: Dictionary['form'] }

export function ContactForm({ locale, services, whatsapp, labels }: Props) {
  const f = labels ?? getDictionary(locale).form
  const pathname = usePathname()
  const [pending, startTransition] = useTransition()
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [waLink, setWaLink] = useState<string | null>(null)

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const fd = new FormData(form)
    fd.set('locale', locale)
    fd.set('sourcePage', pathname ?? '')

    startTransition(async () => {
      const res = await submitLead(fd)
      if (res.ok) {
        setErrors({})
        setStatus('success')
        if (whatsapp) {
          const lines = [
            f.waGreeting,
            '',
            `${f.name}: ${fd.get('name')}`,
            `${f.phone}: ${fd.get('phone')}`,
            fd.get('city') ? `${f.city}: ${fd.get('city')}` : '',
            fd.get('service') ? `${f.service}: ${fd.get('service')}` : '',
            fd.get('message') ? `${f.message}: ${fd.get('message')}` : '',
          ].filter((l, i) => l || i === 1)
          setWaLink(`https://wa.me/${whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(lines.join('\n'))}`)
        }
        form.reset()
      } else {
        setErrors(res.errors ?? {})
        setStatus(res.errors && Object.keys(res.errors).length ? 'idle' : 'error')
      }
    })
  }

  const err = (k: string) =>
    errors[k] ? (
      <span className="field__error" id={`${k}-error`}>
        {f[errors[k] as keyof typeof f] ?? errors[k]}
      </span>
    ) : null

  if (status === 'success') {
    return (
      <div className="contactForm contactForm--done" role="status" aria-live="polite">
        <span className="contactForm__doneIcon">
          <Icon name="CircleCheck" size={44} />
        </span>
        <p>{f.success}</p>
        {waLink && (
          <a href={waLink} target="_blank" rel="noopener noreferrer" className="btn btn--whatsapp">
            <SocialIcon name="whatsapp" size={20} />
            {f.continueWhatsapp}
          </a>
        )}
      </div>
    )
  }

  return (
    <form className="contactForm" onSubmit={onSubmit} noValidate>
      <div className="field">
        <label htmlFor="cf-name">{f.name}</label>
        <input id="cf-name" name="name" required autoComplete="name" placeholder={f.namePh} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-error' : undefined} />
        {err('name')}
      </div>
      <div className="field">
        <label htmlFor="cf-phone">{f.phone}</label>
        <input id="cf-phone" name="phone" required type="tel" inputMode="tel" autoComplete="tel" dir="ltr" placeholder={f.phonePh} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'phone-error' : undefined} />
        {err('phone')}
      </div>
      <div className="field">
        <label htmlFor="cf-email">{f.email}</label>
        <input id="cf-email" name="email" type="email" autoComplete="email" dir="ltr" placeholder={f.emailPh} aria-invalid={!!errors.email} />
        {err('email')}
      </div>
      <div className="field">
        <label htmlFor="cf-city">{f.city}</label>
        <input id="cf-city" name="city" autoComplete="address-level2" placeholder={f.cityPh} />
      </div>
      <div className="field field--full">
        <label htmlFor="cf-service">{f.service}</label>
        <select id="cf-service" name="service" defaultValue="">
          <option value="" disabled>
            {f.servicePh}
          </option>
          {services.map((s) => (
            <option key={s}>{s}</option>
          ))}
          <option>{f.other}</option>
        </select>
      </div>
      <div className="field field--full">
        <label htmlFor="cf-message">{f.message}</label>
        <textarea id="cf-message" name="message" rows={4} placeholder={f.messagePh} />
      </div>
      {/* Honeypot — hidden from people, irresistible to bots */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="cf-company">Company</label>
        <input id="cf-company" name="company" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="field--full contactForm__foot">
        <button className="btn btn--primary btn--lg" type="submit" disabled={pending}>
          {pending ? f.sending : f.submit}
          <Icon name="ArrowRight" size={18} className="flipRtl" />
        </button>
        <small>{f.privacy}</small>
      </div>
      {status === 'error' && (
        <p className="contactForm__error field--full" role="alert">
          {f.error}
        </p>
      )}
    </form>
  )
}

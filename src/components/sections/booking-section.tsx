'use client'

import { ArrowUpRight, CheckCircle2, LoaderCircle, MessageCircle, Phone } from 'lucide-react'
import { useState } from 'react'
import { siteConfig } from '@/src/config/siteConfig'
import { contactFormSchema, type ContactFormValues } from '@/src/lib/contact-schema'
import { MotionReveal } from '@/src/components/motion-reveal'
import { ClosingKing } from '@/src/components/closing-king'

const initialValues: ContactFormValues = { name: '', email: '', country: '', age: '', level: '', preferredTime: '', website: '' }

export function BookingSection() {
  const [values, setValues] = useState<ContactFormValues>(initialValues)
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormValues, string>>>({})
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  function update(field: keyof ContactFormValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
    if (status !== 'idle') setStatus('idle')
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const result = contactFormSchema.safeParse(values)
    if (!result.success) {
      const nextErrors: Partial<Record<keyof ContactFormValues, string>> = {}
      for (const issue of result.error.issues) {
        const key = issue.path[0] as keyof ContactFormValues
        if (!nextErrors[key]) nextErrors[key] = issue.message
      }
      setErrors(nextErrors)
      return
    }
    setStatus('loading')
    try {
      const response = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(result.data) })
      if (!response.ok) throw new Error('Request could not be sent')
      setStatus('success')
      setValues(initialValues)
    } catch {
      setStatus('error')
    }
  }

  function fieldClass(field: keyof ContactFormValues) {
    return `form-control ${errors[field] ? 'border-red-400' : ''}`
  }

  return (
    <section id="booking" className="section-pad booking-section bg-[#10100e]">

      <div className="site-wrap grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-24">
        <MotionReveal><p className="section-label">Your next move starts here</p><h2 className="section-title mt-5">Your next move<br /><span className="italic text-[#d4af37]">begins here.</span></h2><p className="mt-6 max-w-sm text-sm leading-7 text-[#aaa69b]">Tell us a little about the player. Hamsa will get back to you to arrange a free demo class.</p>
          <a href="#booking-form" className="gold-button mt-7 w-fit">Book a free demo class<ArrowUpRight size={15} aria-hidden="true" /></a>
          <div className="mt-5 flex flex-col gap-3"><a href={siteConfig.coach.whatsappUrl} target="_blank" rel="noreferrer" className="outline-button w-fit"><MessageCircle size={16} aria-hidden="true"/>Message on WhatsApp<ArrowUpRight size={14} aria-hidden="true"/></a><a href={siteConfig.coach.phoneHref} className="inline-flex w-fit items-center gap-3 py-2 text-sm text-[#c7c3b9] hover:text-[#ecd98c]"><Phone size={15} aria-hidden="true"/>{siteConfig.coach.phone}</a></div>
          <ClosingKing />
        </MotionReveal>
        <MotionReveal delay={.1}><form id="booking-form" onSubmit={submit} noValidate className="border border-white/10 bg-[#151512] p-6 md:p-9">
          <div className="mb-7"><p className="section-label">Book a free demo</p><p className="mt-2 text-xs text-[#99958b]">Fields marked with * are required.</p></div>
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="flex flex-col gap-2 text-xs text-[#d4d0c5]">Your name *<input className={fieldClass('name')} value={values.name} onChange={(event) => update('name', event.target.value)} autoComplete="name" placeholder="Name" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'name-error' : undefined} />{errors.name && <span id="name-error" className="text-xs text-red-300">{errors.name}</span>}</label>
            <label className="flex flex-col gap-2 text-xs text-[#d4d0c5]">Email address *<input type="email" className={fieldClass('email')} value={values.email} onChange={(event) => update('email', event.target.value)} autoComplete="email" placeholder="you@example.com" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'email-error' : undefined} />{errors.email && <span id="email-error" className="text-xs text-red-300">{errors.email}</span>}</label>
            <label className="flex flex-col gap-2 text-xs text-[#d4d0c5]">Country *<input className={fieldClass('country')} value={values.country} onChange={(event) => update('country', event.target.value)} autoComplete="country-name" placeholder="Country" aria-invalid={Boolean(errors.country)} aria-describedby={errors.country ? 'country-error' : undefined} />{errors.country && <span id="country-error" className="text-xs text-red-300">{errors.country}</span>}</label>
            <label className="flex flex-col gap-2 text-xs text-[#d4d0c5]">Player age *<select className={fieldClass('age')} value={values.age} onChange={(event) => update('age', event.target.value)} aria-invalid={Boolean(errors.age)} aria-describedby={errors.age ? 'age-error' : undefined}><option value="">Choose age range</option><option value="Under 8">Under 8</option><option value="8–12">8–12</option><option value="13–17">13–17</option><option value="18+">18+</option></select>{errors.age && <span id="age-error" className="text-xs text-red-300">{errors.age}</span>}</label>
            <label className="flex flex-col gap-2 text-xs text-[#d4d0c5]">Current level *<select className={fieldClass('level')} value={values.level} onChange={(event) => update('level', event.target.value)} aria-invalid={Boolean(errors.level)} aria-describedby={errors.level ? 'level-error' : undefined}><option value="">Choose a level</option><option value="New to chess">New to chess</option><option value="Beginner">Beginner</option><option value="Intermediate">Intermediate</option><option value="Advanced">Advanced</option><option value="Tournament player">Tournament player</option></select>{errors.level && <span id="level-error" className="text-xs text-red-300">{errors.level}</span>}</label>
            <label className="flex flex-col gap-2 text-xs text-[#d4d0c5]">Preferred time *<input className={fieldClass('preferredTime')} value={values.preferredTime} onChange={(event) => update('preferredTime', event.target.value)} placeholder="Days, times & your timezone" aria-invalid={Boolean(errors.preferredTime)} aria-describedby={errors.preferredTime ? 'time-error' : undefined} />{errors.preferredTime && <span id="time-error" className="text-xs text-red-300">{errors.preferredTime}</span>}</label>
          </div>
          <label className="sr-only" aria-hidden="true">Leave this field blank<input tabIndex={-1} autoComplete="off" name="website" value={values.website} onChange={(event) => update('website', event.target.value)} /></label>
          <button className="gold-button mt-7 w-full" type="submit" disabled={status === 'loading'}>{status === 'loading' ? <><LoaderCircle size={15} className="animate-spin" aria-hidden="true"/>Sending request…</> : <>Request a free demo<ArrowUpRight size={15} aria-hidden="true"/></>}</button>
          <div aria-live="polite" className="mt-4 min-h-6 text-sm">{status === 'success' && <p className="flex items-center gap-2 text-emerald-300"><CheckCircle2 size={16} aria-hidden="true"/>Thanks! Your request is on its way.</p>}{status === 'error' && <p className="text-red-300">We couldn’t send that just now. Please try again or message us on WhatsApp.</p>}</div>
        </form></MotionReveal>
      </div>
    </section>
  )
}

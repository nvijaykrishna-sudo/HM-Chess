import { Resend } from 'resend'
import { NextResponse } from 'next/server'
import { contactFormSchema } from '@/src/lib/contact-schema'

export const runtime = 'nodejs'

export async function POST(request: Request) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Please send a valid booking request.' }, { status: 400 })
  }

  const parsed = contactFormSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: 'Please check the form fields and try again.' }, { status: 400 })
  }

  // Quietly accept automated submissions caught by the hidden honeypot.
  if (parsed.data.website) {
    return NextResponse.json({ ok: true })
  }

  const { name, email, country, age, level, preferredTime } = parsed.data
  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.CONTACT_TO_EMAIL
  const from = process.env.CONTACT_FROM_EMAIL

  if (!apiKey || !to || !from) {
    return NextResponse.json({ error: 'Email booking is unavailable. Please contact Hamsa on WhatsApp.' }, { status: 503 })
  }

  try {
    const resend = new Resend(apiKey)
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: email,
      subject: `Free chess demo request from ${name}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Country: ${country}`,
        `Age: ${age}`,
        `Level: ${level}`,
        `Preferred time: ${preferredTime}`,
      ].join('\n'),
    })
    if (error) {
      console.error('[booking] Resend could not deliver the form submission.', error.name)
      return NextResponse.json({ error: 'We could not send your request just now.' }, { status: 502 })
    }
    return NextResponse.json({ ok: true })
  } catch {
    console.error('[booking] Email delivery failed unexpectedly.')
    return NextResponse.json({ error: 'We could not send your request just now.' }, { status: 502 })
  }
}

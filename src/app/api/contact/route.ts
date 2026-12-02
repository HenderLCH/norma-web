import { NextRequest, NextResponse } from 'next/server'
import type { ContactFormPayload } from '@/src/models/contact'
import { sendContactViaBrevo } from '@/src/services/brevo'

// Rate limit simple en memoria por IP (máx. 5 envíos cada 10 minutos)
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000
const RATE_LIMIT_MAX_REQUESTS = 5
const ipRequests = new Map<string, number[]>()

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const recent = (ipRequests.get(ip) || []).filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS)
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipRequests.set(ip, recent)
    return true
  }
  recent.push(now)
  ipRequests.set(ip, recent)
  return false
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      req.headers.get('x-real-ip') ||
      'unknown'

    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          ok: false,
          error: 'Has realizado demasiadas solicitudes. Intenta nuevamente en unos minutos.',
        },
        { status: 429 },
      )
    }

    const body = (await req.json()) as Partial<ContactFormPayload>

    // Honeypot anti-spam: si un bot llena este campo oculto, respondemos 200 sin enviar nada
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true })
    }

    const fullName = String(body.fullName || '').trim()
    const email = String(body.email || '').trim().toLowerCase()
    const phone = String(body.phone || '').trim()
    const profileType = String(body.profileType || '').trim()
    const subject = String(body.subject || '').trim()
    const message = String(body.message || '').trim()

    if (fullName.length < 2 || fullName.length > 120) {
      return NextResponse.json(
        { ok: false, error: 'Por favor ingresa tu nombre completo.' },
        { status: 400 },
      )
    }

    if (!EMAIL_REGEX.test(email) || email.length > 160) {
      return NextResponse.json(
        { ok: false, error: 'Por favor ingresa un correo electrónico válido.' },
        { status: 400 },
      )
    }

    if (message.length < 5 || message.length > 3000) {
      return NextResponse.json(
        { ok: false, error: 'Por favor escribe un mensaje con más detalle.' },
        { status: 400 },
      )
    }

    const result = await sendContactViaBrevo({
      fullName,
      email,
      phone: phone.slice(0, 40),
      profileType: profileType.slice(0, 80),
      subject: subject.slice(0, 140),
      message,
    })

    return NextResponse.json({
      ok: true,
      messageId: result.messageId,
      contactSynced: result.contactSynced,
    })
  } catch (error) {
    console.error('[API /api/contact] Error:', error)
    return NextResponse.json(
      {
        ok: false,
        error: 'No pudimos enviar tu mensaje en este momento. Intenta de nuevo más tarde.',
      },
      { status: 500 },
    )
  }
}

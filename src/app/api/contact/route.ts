import { NextRequest, NextResponse } from 'next/server'
import type { ContactFormPayload } from '@/src/models/contact'
import { sendContactViaBrevo } from '@/src/services/brevo'
import joinFormConfig from '@/src/config/joinFormConfig.json'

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
const VE_PHONE_REGEX = /^(4(12|14|16|24|26)|2\d{2})\d{7}$/

async function verifyRecaptchaV3(token: string, expectedAction?: string): Promise<boolean> {
  const secret = process.env.RECAPTCHA_SECRET_KEY?.trim()
  if (!secret) return true // Desactivado mientras no esté configurada la llave en .env
  if (!token) return false

  try {
    const params = new URLSearchParams({
      secret,
      response: token,
    })
    const res = await fetch('https://www.google.com/recaptcha/api/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: params.toString(),
    })
    const data = (await res.json()) as {
      success?: boolean
      score?: number
      action?: string
    }
    if (!data.success) return false
    if (typeof data.score === 'number' && data.score < 0.5) return false
    if (expectedAction && data.action && data.action !== expectedAction) return false
    return true
  } catch {
    return false
  }
}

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
    const countryCode = String(body.countryCode || '').trim().toUpperCase()
    const profileType = String(body.profileType || '').trim()
    const company = String(body.company || '').trim()
    const serviceName = String(body.serviceName || '').trim()
    const eventTitle = String(body.eventTitle || '').trim()
    const mainInterest = String(body.mainInterest || '').trim()
    const howDidYouHear = String(body.howDidYouHear || '').trim()
    const acceptedCommunications = Boolean(body.acceptedCommunications)
    const subject =
      String(body.subject || '').trim() ||
      (eventTitle
        ? `Inscripción Academia: ${eventTitle}`
        : serviceName
          ? `Solicitud de servicio: ${serviceName}`
          : mainInterest
            ? `Nuevo registro Únete a NORMA: ${fullName}`
            : '')
    const rawMessage = String(body.message || '').trim()
    const message =
      rawMessage ||
      (eventTitle
        ? [
            `Inscripción en actividad de Academia NORMA: ${eventTitle}`,
            `Tipo de cliente: ${profileType || 'No indicado'}`,
            company ? `Empresa u organización: ${company}` : '',
            `Acepta comunicaciones: ${acceptedCommunications ? 'Sí' : 'No'}`,
          ]
            .filter(Boolean)
            .join('\n')
        : serviceName
          ? `Solicitud de servicio: ${serviceName}${profileType ? `\nTipo de cliente: ${profileType}` : ''}${phone ? `\nTeléfono: ${phone}` : ''}`
          : mainInterest
            ? [
                `Registro desde Únete a NORMA`,
                `Tipo de registro: ${profileType || 'No indicado'}`,
                `Interés principal: ${mainInterest}`,
                `Cómo se enteró: ${howDidYouHear || 'No indicado'}`,
                `Acepta comunicaciones: ${acceptedCommunications ? 'Sí' : 'No'}`,
              ].join('\n')
            : '')

    // Verificación reCAPTCHA v3 (activa automáticamente cuando RECAPTCHA_SECRET_KEY está definido)
    const recaptchaValid = await verifyRecaptchaV3(String(body.recaptchaToken || '').trim())
    if (!recaptchaValid) {
      return NextResponse.json(
        {
          ok: false,
          error: 'No pudimos verificar la validación de seguridad (reCAPTCHA). Intenta de nuevo.',
        },
        { status: 400 },
      )
    }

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

    // Validación de teléfono por país según joinFormConfig.json
    if (countryCode) {
      const countryRule = joinFormConfig.countries.find((c) => c.code === countryCode)
      if (countryRule) {
        const rawDial = countryRule.dialCode.replace('+', '')
        let digits = phone.replace(/\D/g, '')
        if (digits.startsWith(rawDial)) {
          digits = digits.slice(rawDial.length)
        }
        if (countryRule.stripLeadingZero && digits.startsWith('0')) {
          digits = digits.slice(1)
        }
        const countryRegex = new RegExp(countryRule.pattern)
        if (!countryRegex.test(digits)) {
          return NextResponse.json(
            {
              ok: false,
              error: `Ingresa un número válido para ${countryRule.name} (ej. ${countryRule.example}).`,
            },
            { status: 400 },
          )
        }
      }
    } else if (phone.startsWith('+58')) {
      const veDigits = phone.replace(/^\+58/, '').replace(/\D/g, '').replace(/^0/, '')
      if (!VE_PHONE_REGEX.test(veDigits)) {
        return NextResponse.json(
          {
            ok: false,
            error: 'Ingresa un número venezolano válido de 10 dígitos (ej. 414-7139350).',
          },
          { status: 400 },
        )
      }
    }

    if (message.length < 5 || message.length > 3000) {
      return NextResponse.json(
        { ok: false, error: 'Por favor escribe un mensaje con más detalle.' },
        { status: 400 },
      )
    }

    const submissionType =
      body.submissionType ||
      (eventTitle ? 'academy' : serviceName ? 'service' : mainInterest ? 'registration' : 'contact')

    const result = await sendContactViaBrevo({
      submissionType,
      fullName,
      email,
      phone: phone.slice(0, 40),
      countryCode,
      profileType: profileType.slice(0, 120),
      company: company.slice(0, 120),
      serviceName: serviceName.slice(0, 120),
      eventTitle: eventTitle.slice(0, 180),
      mainInterest: mainInterest.slice(0, 120),
      howDidYouHear: howDidYouHear.slice(0, 120),
      acceptedCommunications,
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

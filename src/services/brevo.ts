import type { ContactFormPayload, BrevoEmailResult } from '@/src/models/contact'

const BREVO_API_BASE = 'https://api.brevo.com/v3'

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function getBrevoConfig() {
  const apiKey = process.env.BREVO_API_KEY?.trim()
  const senderEmail = process.env.BREVO_SENDER_EMAIL?.trim()
  const senderName = process.env.BREVO_SENDER_NAME?.trim() || 'NORMA'
  const recipientEmails = (process.env.BREVO_RECIPIENT_EMAIL || senderEmail || '')
    .split(',')
    .map((e) => e.trim())
    .filter(Boolean)
  const listIdRaw = process.env.BREVO_LIST_ID?.trim()
  const listId = listIdRaw ? Number.parseInt(listIdRaw, 10) : undefined

  if (!apiKey) {
    throw new Error('Falta la variable de entorno BREVO_API_KEY en el servidor.')
  }
  if (!senderEmail) {
    throw new Error('Falta la variable de entorno BREVO_SENDER_EMAIL en el servidor.')
  }
  if (recipientEmails.length === 0) {
    throw new Error('Falta la variable de entorno BREVO_RECIPIENT_EMAIL en el servidor.')
  }

  return {
    apiKey,
    senderEmail,
    senderName,
    recipientEmails,
    listId: Number.isFinite(listId) ? listId : undefined,
  }
}

export async function sendContactViaBrevo(
  payload: ContactFormPayload,
): Promise<BrevoEmailResult> {
  const cfg = getBrevoConfig()

  const safeName = escapeHtml(payload.fullName)
  const safeEmail = escapeHtml(payload.email)
  const safePhone = payload.phone ? escapeHtml(payload.phone) : 'No indicado'
  const safeProfile = payload.profileType ? escapeHtml(payload.profileType) : 'General'
  const safeSubject = payload.subject
    ? escapeHtml(payload.subject)
    : `Nueva consulta web de ${safeName}`
  const safeMessage = escapeHtml(payload.message).replace(/\n/g, '<br />')

  const htmlContent = `
    <div style="font-family: Arial, Helvetica, sans-serif; color: #061D54; max-width: 600px; margin: 0 auto; border: 1px solid #E2E8F0; border-radius: 12px; overflow: hidden;">
      <div style="background: linear-gradient(90deg, #061D54 0%, #0D40BA 100%); padding: 24px; color: #FFFFFF;">
        <h2 style="margin: 0; font-size: 20px;">Nueva solicitud desde NORMA Web</h2>
        <p style="margin: 6px 0 0; font-size: 13px; color: #02F4FF;">${safeSubject}</p>
      </div>
      <div style="padding: 24px; background: #FFFFFF; font-size: 14px; line-height: 1.6; color: #141414;">
        <p style="margin: 0 0 10px;"><strong>Nombre:</strong> ${safeName}</p>
        <p style="margin: 0 0 10px;"><strong>Correo:</strong> ${safeEmail}</p>
        <p style="margin: 0 0 10px;"><strong>Teléfono:</strong> ${safePhone}</p>
        <p style="margin: 0 0 16px;"><strong>Perfil / Servicio:</strong> ${safeProfile}</p>
        <div style="padding: 16px; background: #F8FAFC; border-left: 4px solid #02F4FF; border-radius: 6px;">
          <p style="margin: 0 0 6px; font-weight: bold; color: #061D54;">Mensaje:</p>
          <p style="margin: 0;">${safeMessage}</p>
        </div>
      </div>
    </div>
  `

  // 1. Enviar correo transaccional al equipo de NORMA
  const emailRes = await fetch(`${BREVO_API_BASE}/smtp/email`, {
    method: 'POST',
    headers: {
      accept: 'application/json',
      'content-type': 'application/json',
      'api-key': cfg.apiKey,
    },
    body: JSON.stringify({
      sender: {
        name: cfg.senderName,
        email: cfg.senderEmail,
      },
      to: cfg.recipientEmails.map((email) => ({ email })),
      replyTo: {
        email: payload.email,
        name: payload.fullName,
      },
      subject: `[NORMA Web] ${payload.subject?.trim() || `Consulta de ${payload.fullName}`}`,
      htmlContent,
    }),
  })

  if (!emailRes.ok) {
    const errText = await emailRes.text().catch(() => '')
    throw new Error(`Error enviando correo en Brevo (${emailRes.status}): ${errText}`)
  }

  const emailData = (await emailRes.json().catch(() => ({}))) as { messageId?: string }

  // 2. Registrar / actualizar contacto en Brevo CRM (no bloquea el envío si falla)
  let contactSynced = false
  try {
    const [firstName, ...restName] = payload.fullName.trim().split(/\s+/)
    const lastName = restName.join(' ')

    const attributes: Record<string, string> = {
      NOMBRE: firstName || payload.fullName,
      FIRSTNAME: firstName || payload.fullName,
    }
    if (lastName) {
      attributes.APELLIDOS = lastName
      attributes.LASTNAME = lastName
    }
    if (payload.phone) {
      attributes.TELEFONO = payload.phone
    }

    const contactRes = await fetch(`${BREVO_API_BASE}/contacts`, {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'content-type': 'application/json',
        'api-key': cfg.apiKey,
      },
      body: JSON.stringify({
        email: payload.email,
        attributes,
        ...(cfg.listId ? { listIds: [cfg.listId] } : {}),
        updateEnabled: true,
      }),
    })

    contactSynced = contactRes.ok
  } catch {
    contactSynced = false
  }

  return {
    ok: true,
    messageId: emailData.messageId,
    contactSynced,
  }
}

import type {
  ContactFormPayload,
  ContactSubmissionType,
  BrevoEmailResult,
} from '@/src/models/contact'

const BREVO_API_BASE = 'https://api.brevo.com/v3'
const ACADEMY_FOLDER_NAME = 'Academia NORMA'
const courseListCache = new Map<string, number>()
let cachedAcademyFolderId: number | null = null

async function resolveAcademyFolderId(apiKey: string): Promise<number> {
  if (cachedAcademyFolderId) return cachedAcademyFolderId
  const headers = {
    accept: 'application/json',
    'content-type': 'application/json',
    'api-key': apiKey,
  }
  try {
    const res = await fetch(`${BREVO_API_BASE}/contacts/folders?limit=50&offset=0`, {
      headers,
      signal: AbortSignal.timeout(6000),
    })
    if (res.ok) {
      const data = (await res.json()) as { folders?: { id: number; name: string }[] }
      const existing = (data.folders || []).find(
        (f) => f.name.trim().toLowerCase() === ACADEMY_FOLDER_NAME.toLowerCase(),
      )
      if (existing?.id) {
        cachedAcademyFolderId = existing.id
        return existing.id
      }
    }

    const createRes = await fetch(`${BREVO_API_BASE}/contacts/folders`, {
      method: 'POST',
      headers,
      signal: AbortSignal.timeout(6000),
      body: JSON.stringify({ name: ACADEMY_FOLDER_NAME }),
    })
    if (createRes.ok) {
      const created = (await createRes.json()) as { id?: number }
      if (created.id) {
        cachedAcademyFolderId = created.id
        return created.id
      }
    }
  } catch {
    // Fallback al folder por defecto (1)
  }
  return 1
}

function formatCourseListName(eventTitle: string): string {
  const clean = eventTitle.replace(/\s+/g, ' ').trim()
  const full = `Academia - ${clean}`
  return full.length <= 50 ? full : `${full.slice(0, 49).trim()}…`
}

async function resolveAcademyCourseListId(
  apiKey: string,
  eventTitle: string,
): Promise<number | undefined> {
  const listName = formatCourseListName(eventTitle)
  const cacheKey = listName.toLowerCase()
  const cached = courseListCache.get(cacheKey)
  if (cached) return cached

  const headers = {
    accept: 'application/json',
    'content-type': 'application/json',
    'api-key': apiKey,
  }

  try {
    const folderId = await resolveAcademyFolderId(apiKey)

    const listRes = await fetch(
      `${BREVO_API_BASE}/contacts/folders/${folderId}/lists?limit=50&offset=0`,
      { headers, signal: AbortSignal.timeout(6000) },
    )
    if (listRes.ok) {
      const data = (await listRes.json()) as { lists?: { id: number; name: string }[] }
      const existing = (data.lists || []).find(
        (l) => l.name.trim().toLowerCase() === cacheKey,
      )
      if (existing?.id) {
        courseListCache.set(cacheKey, existing.id)
        return existing.id
      }
    }

    const createRes = await fetch(`${BREVO_API_BASE}/contacts/lists`, {
      method: 'POST',
      headers,
      signal: AbortSignal.timeout(6000),
      body: JSON.stringify({ name: listName, folderId }),
    })
    if (createRes.ok) {
      const created = (await createRes.json()) as { id?: number }
      if (created.id) {
        courseListCache.set(cacheKey, created.id)
        return created.id
      }
    }
  } catch (err) {
    console.warn('[Brevo] No se pudo resolver/crear lista por curso:', err)
  }

  return undefined
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function parseListId(raw?: string): number | undefined {
  if (!raw) return undefined
  const parsed = Number.parseInt(raw.trim(), 10)
  return Number.isFinite(parsed) ? parsed : undefined
}

function getBrevoConfig() {
  const apiKey = process.env.BREVO_API_KEY?.trim()
  const senderEmail = process.env.BREVO_SENDER_EMAIL?.trim()
  const senderName = process.env.BREVO_SENDER_NAME?.trim() || 'NORMA'
  const recipientEmails = (process.env.BREVO_RECIPIENT_EMAIL || senderEmail || '')
    .split(',')
    .map((e) => e.trim())
    .filter(Boolean)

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
    defaultListId: parseListId(process.env.BREVO_LIST_ID),
    servicesListId: parseListId(process.env.BREVO_LIST_ID_SERVICIOS),
    registrationListId: parseListId(process.env.BREVO_LIST_ID_REGISTRO),
    academyListId: parseListId(process.env.BREVO_LIST_ID_ACADEMIA),
    communicationsListId: parseListId(process.env.BREVO_LIST_ID_COMUNICACIONES),
  }
}

function resolveSubmissionType(payload: ContactFormPayload): ContactSubmissionType {
  if (payload.submissionType) return payload.submissionType
  if (payload.eventTitle) return 'academy'
  if (payload.serviceName) return 'service'
  if (payload.mainInterest) return 'registration'
  return 'contact'
}

export async function sendContactViaBrevo(
  payload: ContactFormPayload,
): Promise<BrevoEmailResult> {
  const cfg = getBrevoConfig()
  const submissionType = resolveSubmissionType(payload)

  const typeMeta: Record<
    ContactSubmissionType,
    { badge: string; subjectPrefix: string; tag: string; origin: string }
  > = {
    service: {
      badge: 'SOLICITUD DE SERVICIO',
      subjectPrefix: '[NORMA · Servicio]',
      tag: 'solicitud-servicio',
      origin: 'Solicitud de servicio',
    },
    registration: {
      badge: 'REGISTRO ÚNETE A NORMA',
      subjectPrefix: '[NORMA · Registro]',
      tag: 'registro-unete',
      origin: 'Registro Únete a NORMA',
    },
    academy: {
      badge: 'INSCRIPCIÓN ACADEMIA NORMA',
      subjectPrefix: '[NORMA · Academia]',
      tag: 'inscripcion-academia',
      origin: 'Inscripción Academia NORMA',
    },
    contact: {
      badge: 'CONSULTA WEB',
      subjectPrefix: '[NORMA · Web]',
      tag: 'contacto-web',
      origin: 'Contacto Web',
    },
  }

  const meta = typeMeta[submissionType]
  const tags = [meta.tag]
  if (payload.acceptedCommunications) {
    tags.push('acepta-comunicaciones')
  }

  const safeName = escapeHtml(payload.fullName)
  const safeEmail = escapeHtml(payload.email)
  const safePhone = payload.phone ? escapeHtml(payload.phone) : 'No indicado'
  const safeProfile = payload.profileType ? escapeHtml(payload.profileType) : 'General'
  const safeSubject = payload.subject
    ? escapeHtml(payload.subject)
    : `Nueva solicitud de ${safeName}`
  const safeMessage = escapeHtml(payload.message).replace(/\n/g, '<br />')

  const extraRows = [
    payload.eventTitle
      ? `<p style="margin: 0 0 10px;"><strong>Actividad de Academia:</strong> ${escapeHtml(payload.eventTitle)}</p>`
      : '',
    payload.company
      ? `<p style="margin: 0 0 10px;"><strong>Empresa u organización:</strong> ${escapeHtml(payload.company)}</p>`
      : '',
    payload.serviceName
      ? `<p style="margin: 0 0 10px;"><strong>Servicio solicitado:</strong> ${escapeHtml(payload.serviceName)}</p>`
      : '',
    payload.mainInterest
      ? `<p style="margin: 0 0 10px;"><strong>Interés principal:</strong> ${escapeHtml(payload.mainInterest)}</p>`
      : '',
    payload.howDidYouHear
      ? `<p style="margin: 0 0 10px;"><strong>¿Cómo se enteró?:</strong> ${escapeHtml(payload.howDidYouHear)}</p>`
      : '',
    submissionType === 'registration' || submissionType === 'academy'
      ? `<p style="margin: 0 0 10px;"><strong>Acepta comunicaciones / Academia:</strong> ${payload.acceptedCommunications ? 'Sí (agregado a lista de comunicaciones)' : 'No'}</p>`
      : '',
  ]
    .filter(Boolean)
    .join('')

  const logoUrl =
    process.env.BREVO_LOGO_URL?.trim() ||
    'https://pub-3cfc0572f6a6402ea1afb9ba6dae19ec.r2.dev/norma-logo-claro.png?v=5'

  const htmlContent = `
    <div style="font-family: Arial, Helvetica, sans-serif; color: #061D54; max-width: 600px; margin: 0 auto; border: 1px solid #E2E8F0; border-radius: 12px; overflow: hidden;">
      <div style="background: linear-gradient(90deg, #061D54 0%, #0D40BA 100%); padding: 24px; color: #FFFFFF;">
        <img src="${logoUrl}" alt="NORMA" height="40" style="display: block; height: 40px; width: auto; margin-bottom: 14px;" />
        <span style="display: inline-block; background: #02F4FF; color: #061D54; font-size: 11px; font-weight: bold; padding: 4px 10px; border-radius: 999px; letter-spacing: 0.5px;">${meta.badge}</span>
        <h2 style="margin: 12px 0 0; font-size: 20px;">Nueva solicitud desde NORMA Web</h2>
        <p style="margin: 6px 0 0; font-size: 13px; color: #02F4FF;">${safeSubject}</p>
      </div>
      <div style="padding: 24px; background: #FFFFFF; font-size: 14px; line-height: 1.6; color: #141414;">
        <p style="margin: 0 0 10px;"><strong>Nombre:</strong> ${safeName}</p>
        <p style="margin: 0 0 10px;"><strong>Correo:</strong> ${safeEmail}</p>
        <p style="margin: 0 0 10px;"><strong>Teléfono:</strong> ${safePhone}</p>
        <p style="margin: 0 0 10px;"><strong>Tipo de cliente / perfil:</strong> ${safeProfile}</p>
        ${extraRows}
        <div style="margin-top: 16px; padding: 16px; background: #F8FAFC; border-left: 4px solid #02F4FF; border-radius: 6px;">
          <p style="margin: 0 0 6px; font-weight: bold; color: #061D54;">Detalle:</p>
          <p style="margin: 0;">${safeMessage}</p>
        </div>
      </div>
    </div>
  `

  // 1. Enviar correo transaccional etiquetado en Brevo
  const emailRes = await fetch(`${BREVO_API_BASE}/smtp/email`, {
    method: 'POST',
    headers: {
      accept: 'application/json',
      'content-type': 'application/json',
      'api-key': cfg.apiKey,
    },
    signal: AbortSignal.timeout(12000),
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
      subject: `${meta.subjectPrefix} ${payload.subject?.trim() || `Consulta de ${payload.fullName}`}`,
      htmlContent,
      tags,
    }),
  })

  if (!emailRes.ok) {
    const errText = await emailRes.text().catch(() => '')
    throw new Error(`Error enviando correo en Brevo (${emailRes.status}): ${errText}`)
  }

  const emailData = (await emailRes.json().catch(() => ({}))) as { messageId?: string }

  // 2. Registrar / actualizar contacto y segmentarlo por lista en Brevo CRM
  let contactSynced = false
  try {
    const [firstName, ...restName] = payload.fullName.trim().split(/\s+/)
    const lastName = restName.join(' ')

    const attributes: Record<string, string | boolean> = {
      NOMBRE: firstName || payload.fullName,
      FIRSTNAME: firstName || payload.fullName,
      ORIGEN: meta.origin,
    }
    if (lastName) {
      attributes.APELLIDOS = lastName
      attributes.LASTNAME = lastName
    }
    if (payload.phone) {
      attributes.TELEFONO = payload.phone
      const e164 = '+' + payload.phone.replace(/\D/g, '')
      if (e164.length >= 10 && e164.length <= 16) {
        attributes.SMS = e164
      }
    }
    if (payload.profileType) {
      attributes.TIPO_CLIENTE = payload.profileType
    }
    if (payload.company) {
      attributes.EMPRESA = payload.company
    }
    if (payload.mainInterest || payload.serviceName || payload.eventTitle) {
      attributes.INTERES = payload.eventTitle || payload.mainInterest || payload.serviceName || ''
    }
    if (payload.howDidYouHear) {
      attributes.COMO_SE_ENTERO = payload.howDidYouHear
    }
    if (submissionType === 'registration' || submissionType === 'academy') {
      attributes.ACEPTA_COMUNICACIONES = Boolean(payload.acceptedCommunications)
    }

    const listIds: number[] = []
    if (submissionType === 'service') {
      const target = cfg.servicesListId ?? cfg.defaultListId
      if (target) listIds.push(target)
    } else if (submissionType === 'academy') {
      const acadList = cfg.academyListId ?? cfg.defaultListId
      if (acadList) listIds.push(acadList)
      if (payload.eventTitle) {
        const courseListId = await resolveAcademyCourseListId(cfg.apiKey, payload.eventTitle)
        if (courseListId && !listIds.includes(courseListId)) {
          listIds.push(courseListId)
        }
      }
      if (payload.acceptedCommunications && cfg.communicationsListId) {
        listIds.push(cfg.communicationsListId)
      }
    } else if (submissionType === 'registration') {
      const regList = cfg.registrationListId ?? cfg.defaultListId
      if (regList) listIds.push(regList)
      if (payload.acceptedCommunications && cfg.communicationsListId) {
        listIds.push(cfg.communicationsListId)
      }
    } else if (cfg.defaultListId) {
      listIds.push(cfg.defaultListId)
    }

    const postContact = async (attrs: Record<string, string | boolean>) =>
      fetch(`${BREVO_API_BASE}/contacts`, {
        method: 'POST',
        headers: {
          accept: 'application/json',
          'content-type': 'application/json',
          'api-key': cfg.apiKey,
        },
        signal: AbortSignal.timeout(8000),
        body: JSON.stringify({
          email: payload.email,
          attributes: attrs,
          ...(listIds.length > 0 ? { listIds } : {}),
          updateEnabled: true,
        }),
      })

    let contactRes = await postContact(attributes)
    // Si SMS está duplicado en otro correo de prueba en Brevo, reintentar sin SMS para no perder el contacto ni las listas
    if (!contactRes.ok && attributes.SMS) {
      const { SMS: _ignored, ...attrsWithoutSms } = attributes
      contactRes = await postContact(attrsWithoutSms)
    }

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

import { NextRequest, NextResponse } from 'next/server'

const RATE_LIMIT_WINDOW_MS = 5 * 60 * 1000
const RATE_LIMIT_MAX_REQUESTS = 30
const ipHits = new Map<string, number[]>()

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const recent = (ipHits.get(ip) || []).filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS)
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipHits.set(ip, recent)
    return true
  }
  recent.push(now)
  ipHits.set(ip, recent)
  return false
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
          error: 'Has enviado muchos mensajes en poco tiempo. Espera unos minutos e intenta de nuevo.',
        },
        { status: 429 },
      )
    }

    const webhookUrl = process.env.NORMA_N8N_WEBHOOK_URL?.trim()
    const headerName = process.env.NORMA_N8N_HEADER_NAME?.trim() || 'X-Norma-Sync-Key'
    const botKey = process.env.NORMA_N8N_BOT_KEY?.trim()

    if (!webhookUrl || !botKey) {
      return NextResponse.json(
        { ok: false, error: 'El chat de NORMA no está configurado en el servidor.' },
        { status: 503 },
      )
    }

    const body = (await req.json().catch(() => ({}))) as {
      session_id?: unknown
      message?: unknown
      user_profile?: unknown
      page_url?: unknown
    }

    const sessionId = String(body.session_id ?? '').trim().slice(0, 120)
    const message = String(body.message ?? '').trim()
    const userProfile = String(body.user_profile ?? '').trim().slice(0, 80)
    const pageUrl = String(body.page_url ?? '').trim().slice(0, 500)

    if (!sessionId || !message) {
      return NextResponse.json(
        { ok: false, error: 'Los campos session_id y message son obligatorios.' },
        { status: 400 },
      )
    }

    if (message.length > 3000) {
      return NextResponse.json(
        { ok: false, error: 'El mensaje supera el límite de 3000 caracteres.' },
        { status: 400 },
      )
    }

    const upstreamRes = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        [headerName]: botKey,
      },
      body: JSON.stringify({
        session_id: sessionId,
        message,
        ...(userProfile ? { user_profile: userProfile } : {}),
        ...(pageUrl ? { page_url: pageUrl } : {}),
      }),
      signal: AbortSignal.timeout(60000),
    })

    const data = (await upstreamRes.json().catch(() => null)) as {
      ok?: boolean
      session_id?: string
      reply?: string
      error?: string
      message?: string
    } | null

    if (!upstreamRes.ok || !data) {
      return NextResponse.json(
        {
          ok: false,
          error:
            data?.error ||
            data?.message ||
            'El asistente no pudo responder en este momento. Intenta de nuevo.',
        },
        { status: upstreamRes.status >= 400 ? upstreamRes.status : 502 },
      )
    }

    return NextResponse.json(
      {
        ok: data.ok ?? true,
        session_id: data.session_id || sessionId,
        reply: data.reply || '',
      },
      { status: 200 },
    )
  } catch (err) {
    console.error('[API /api/chat] Error:', err)
    return NextResponse.json(
      {
        ok: false,
        error: 'El asistente tardó demasiado o no está disponible temporalmente. Intenta de nuevo.',
      },
      { status: 502 },
    )
  }
}

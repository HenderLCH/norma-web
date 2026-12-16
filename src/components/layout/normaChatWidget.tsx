'use client'

import React, { useCallback, useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'

interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  createdAt: number
}

interface ChatSession {
  sessionId: string
  title: string
  updatedAt: number
  messages: ChatMessage[]
}

const STORAGE_KEY = 'norma_chat_sessions_v1'
const MAX_SESSIONS = 15
const NORMA_AVATAR_URL = '/images/norma-chat-avatar.png'

const PROFILE_OPTIONS = ['Persona Natural', 'Profesional', 'Empresa'] as const

const QUICK_PROMPTS = [
  '¿Qué servicios ofrece NORMA?',
  'Obligaciones tributarias con el SENIAT',
  'Requisitos para constituir una empresa',
]

function generateSessionId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `web-${crypto.randomUUID()}`
  }
  return `web-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`
}

function createEmptySession(): ChatSession {
  return {
    sessionId: generateSessionId(),
    title: 'Nueva conversación',
    updatedAt: Date.now(),
    messages: [
      {
        id: 'welcome',
        role: 'assistant',
        content:
          '¡Hola! Soy **NORMA**, tu asistente de orientación legal, tributaria, contable y financiera en Venezuela.\n\n¿En qué te puedo ayudar hoy?',
        createdAt: Date.now(),
      },
    ],
  }
}

function inferProfileFromPath(pathname: string): string {
  if (pathname.startsWith('/soluciones/persona-natural')) return 'Persona Natural'
  if (pathname.startsWith('/soluciones/profesional')) return 'Profesional'
  if (pathname.startsWith('/soluciones/empresa')) return 'Empresa'
  return ''
}

function formatSessionTime(ts: number): string {
  try {
    const d = new Date(ts)
    const now = new Date()
    const isToday =
      d.getDate() === now.getDate() &&
      d.getMonth() === now.getMonth() &&
      d.getFullYear() === now.getFullYear()
    if (isToday) {
      return `Hoy, ${new Intl.DateTimeFormat('es-VE', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      }).format(d)}`
    }
    return new Intl.DateTimeFormat('es-VE', {
      day: 'numeric',
      month: 'short',
    }).format(d)
  } catch {
    return ''
  }
}

function playSoftReplyChime(): boolean {
  if (typeof window === 'undefined') return false
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!AudioCtx) return false
    const ctx = new AudioCtx()
    if (ctx.state === 'suspended') {
      void ctx.close()
      return false
    }
    const now = ctx.currentTime
    // Dos tonos suaves tipo notificación push (Sol5 -> Do6)
    const osc1 = ctx.createOscillator()
    const osc2 = ctx.createOscillator()
    const gain = ctx.createGain()

    osc1.type = 'sine'
    osc2.type = 'sine'
    osc1.frequency.setValueAtTime(784, now)
    osc2.frequency.setValueAtTime(1046.5, now + 0.085)

    gain.gain.setValueAtTime(0.001, now)
    gain.gain.linearRampToValueAtTime(0.14, now + 0.02)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34)

    osc1.connect(gain)
    osc2.connect(gain)
    gain.connect(ctx.destination)

    osc1.start(now)
    osc1.stop(now + 0.12)
    osc2.start(now + 0.085)
    osc2.stop(now + 0.35)
    osc2.onended = () => {
      void ctx.close()
    }
    return true
  } catch {
    return false
  }
}

function renderInlineMarkdown(text: string): React.ReactNode[] {
  const tokenRegex = /(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\(https?:\/\/[^\s)]+\)|https?:\/\/[^\s)]+)/g
  const parts = text.split(tokenRegex)

  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="font-semibold text-[#00204B]">
          {part.slice(2, -2)}
        </strong>
      )
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return (
        <em key={i} className="italic">
          {part.slice(1, -1)}
        </em>
      )
    }
    const mdLink = part.match(/^\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)$/)
    if (mdLink) {
      return (
        <a
          key={i}
          href={mdLink[2]}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-[#006AE8] underline hover:text-[#00204B]"
        >
          {mdLink[1]}
        </a>
      )
    }
    if (/^https?:\/\//i.test(part)) {
      return (
        <a
          key={i}
          href={part}
          target="_blank"
          rel="noopener noreferrer"
          className="break-all font-medium text-[#006AE8] underline hover:text-[#00204B]"
        >
          {part}
        </a>
      )
    }
    return <React.Fragment key={i}>{part}</React.Fragment>
  })
}

function MarkdownMessage({ content }: { content: string }) {
  const lines = content.split(/\r?\n/)
  const blocks: React.ReactNode[] = []
  let listItems: string[] = []
  let listOrdered = false

  const flushList = (keyPrefix: string) => {
    if (listItems.length === 0) return
    if (listOrdered) {
      blocks.push(
        <ol key={`${keyPrefix}-ol`} className="my-1.5 list-decimal space-y-1 pl-5">
          {listItems.map((item, idx) => (
            <li key={idx}>{renderInlineMarkdown(item)}</li>
          ))}
        </ol>,
      )
    } else {
      blocks.push(
        <ul key={`${keyPrefix}-ul`} className="my-1.5 list-disc space-y-1 pl-5">
          {listItems.map((item, idx) => (
            <li key={idx}>{renderInlineMarkdown(item)}</li>
          ))}
        </ul>,
      )
    }
    listItems = []
  }

  lines.forEach((rawLine, idx) => {
    const trimmed = rawLine.trim()
    const bulletMatch = trimmed.match(/^[-•*]\s+(.+)$/)
    const orderedMatch = trimmed.match(/^\d+\.\s+(.+)$/)

    if (bulletMatch) {
      if (listItems.length > 0 && listOrdered) flushList(`l-${idx}`)
      listOrdered = false
      listItems.push(bulletMatch[1])
    } else if (orderedMatch) {
      if (listItems.length > 0 && !listOrdered) flushList(`l-${idx}`)
      listOrdered = true
      listItems.push(orderedMatch[1])
    } else {
      flushList(`l-${idx}`)
      if (trimmed === '') {
        blocks.push(<div key={`sp-${idx}`} className="h-2" />)
      } else {
        blocks.push(
          <p key={`p-${idx}`} className="leading-[1.55]">
            {renderInlineMarkdown(rawLine)}
          </p>,
        )
      }
    }
  })

  flushList('end')

  return <div className="space-y-1 text-[13.5px] text-[#141414]">{blocks}</div>
}

export function NormaChatWidget() {
  const pathname = usePathname() || '/'
  const [open, setOpen] = useState(false)
  const [showGreetingBubble, setShowGreetingBubble] = useState(false)
  const [hasUnreadGreeting, setHasUnreadGreeting] = useState(false)
  const [showSessionsDrawer, setShowSessionsDrawer] = useState(false)

  const [sessions, setSessions] = useState<ChatSession[]>([])
  const [activeSessionId, setActiveSessionId] = useState<string>('')
  const [userProfile, setUserProfile] = useState<string>('')
  const [input, setInput] = useState('')
  const [sending, setSending] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  const messagesEndRef = useRef<HTMLDivElement | null>(null)
  const inputRef = useRef<HTMLTextAreaElement | null>(null)
  const widgetRef = useRef<HTMLDivElement | null>(null)

  // Cargar sesiones previas desde localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw) as { sessions?: ChatSession[]; activeSessionId?: string }
        if (Array.isArray(parsed.sessions) && parsed.sessions.length > 0) {
          setSessions(parsed.sessions)
          setActiveSessionId(parsed.activeSessionId || parsed.sessions[0].sessionId)
          return
        }
      }
    } catch {
      // Ignore corrupt storage
    }
    const fresh = createEmptySession()
    setSessions([fresh])
    setActiveSessionId(fresh.sessionId)
  }, [])

  // Persistir sesiones
  useEffect(() => {
    if (sessions.length === 0 || !activeSessionId) return
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          sessions: sessions.slice(0, MAX_SESSIONS),
          activeSessionId,
        }),
      )
    } catch {
      // Ignore storage quota errors
    }
  }, [sessions, activeSessionId])

  // Detectar perfil por ruta (/soluciones/...) si el usuario no eligió otro
  useEffect(() => {
    const inferred = inferProfileFromPath(pathname)
    if (inferred) {
      setUserProfile(inferred)
    }
  }, [pathname])

  // Mostrar burbuja de saludo tipo notificación push a los 1.2s + pitido suave en desktop
  useEffect(() => {
    let cleanupUnlock: (() => void) | null = null
    let greetingVisible = false
    let chimePlayed = false

    const tryPlayNow = () => {
      if (chimePlayed) return true
      const ok = playSoftReplyChime()
      if (ok) {
        chimePlayed = true
        cleanupUnlock?.()
      }
      return ok
    }

    const onFirstInteraction = (ev: Event) => {
      // Si el usuario interactuó directamente con el widget del chat, no disparar el pitido de saludo
      if (widgetRef.current && ev.target instanceof Node && widgetRef.current.contains(ev.target)) {
        cleanupUnlock?.()
        return
      }
      if (greetingVisible) {
        tryPlayNow()
      }
    }

    const isDesktop = typeof window !== 'undefined' && window.innerWidth >= 768
    if (isDesktop) {
      window.addEventListener('pointerdown', onFirstInteraction, true)
      window.addEventListener('keydown', onFirstInteraction, true)
      cleanupUnlock = () => {
        window.removeEventListener('pointerdown', onFirstInteraction, true)
        window.removeEventListener('keydown', onFirstInteraction, true)
      }
    }

    const timer = setTimeout(() => {
      greetingVisible = true
      setShowGreetingBubble(true)
      setHasUnreadGreeting(true)

      if (isDesktop) {
        tryPlayNow()
      }
    }, 1200)

    return () => {
      clearTimeout(timer)
      cleanupUnlock?.()
    }
  }, [])

  // En mobile (< 768px), bloquear scroll e interacción del fondo mientras el chat esté abierto
  useEffect(() => {
    if (!open) return

    const applyLock = () => {
      const isMobile = window.innerWidth < 768
      if (isMobile) {
        document.documentElement.style.overflow = 'hidden'
        document.body.style.overflow = 'hidden'
        document.body.style.overscrollBehavior = 'none'
      } else {
        document.documentElement.style.overflow = ''
        document.body.style.overflow = ''
        document.body.style.overscrollBehavior = ''
      }
    }

    applyLock()
    window.addEventListener('resize', applyLock)

    return () => {
      window.removeEventListener('resize', applyLock)
      document.documentElement.style.overflow = ''
      document.body.style.overflow = ''
      document.body.style.overscrollBehavior = ''
    }
  }, [open])

  // Abrir automáticamente el chat si la URL incluye #chat o ?chat=1 / ?chat=true / ?chat=open
  useEffect(() => {
    const checkUrlAndOpen = () => {
      if (typeof window === 'undefined') return
      const hash = window.location.hash.toLowerCase()
      const params = new URLSearchParams(window.location.search)
      const chatParam = (params.get('chat') || '').toLowerCase()
      if (hash === '#chat' || chatParam === '1' || chatParam === 'true' || chatParam === 'open') {
        setOpen(true)
        setShowGreetingBubble(false)
        setHasUnreadGreeting(false)
      }
    }

    checkUrlAndOpen()
    window.addEventListener('hashchange', checkUrlAndOpen)
    return () => {
      window.removeEventListener('hashchange', checkUrlAndOpen)
    }
  }, [pathname])

  // Evento global + interceptación de todos los botones "Habla con NORMA" en el sitio
  useEffect(() => {
    const handleOpen = () => {
      setOpen(true)
      setShowGreetingBubble(false)
      setHasUnreadGreeting(false)
    }

    const handleGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null
      const trigger = target?.closest('a, button') as HTMLElement | null
      if (!trigger) return
      if (widgetRef.current?.contains(trigger)) return

      const label = (trigger.textContent || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .trim()
      const href = trigger.getAttribute('href') || ''

      if (label.includes('habla con norma') || href === '#chat' || href === '/#chat') {
        e.preventDefault()
        handleOpen()
      }
    }

    window.addEventListener('norma:open-chat', handleOpen)
    document.addEventListener('click', handleGlobalClick, true)
    return () => {
      window.removeEventListener('norma:open-chat', handleOpen)
      document.removeEventListener('click', handleGlobalClick, true)
    }
  }, [])

  const activeSession =
    sessions.find((s) => s.sessionId === activeSessionId) || sessions[0] || null

  useEffect(() => {
    if (open) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [open, activeSession?.messages.length, sending])

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 100)
    }
  }, [open, activeSessionId])

  const startNewChat = useCallback(() => {
    const fresh = createEmptySession()
    setSessions((prev) => [fresh, ...prev].slice(0, MAX_SESSIONS))
    setActiveSessionId(fresh.sessionId)
    setShowSessionsDrawer(false)
    setErrorMsg('')
  }, [])

  const deleteSession = (targetId: string) => {
    setSessions((prev) => {
      const remaining = prev.filter((s) => s.sessionId !== targetId)
      if (remaining.length === 0) {
        const fresh = createEmptySession()
        setActiveSessionId(fresh.sessionId)
        return [fresh]
      }
      if (activeSessionId === targetId) {
        setActiveSessionId(remaining[0].sessionId)
      }
      return remaining
    })
  }

  const sendMessage = async (textOverride?: string) => {
    const text = (textOverride ?? input).trim()
    if (!text || sending || !activeSession) return

    setErrorMsg('')
    if (!textOverride) setInput('')

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: text,
      createdAt: Date.now(),
    }

    const currentSessionId = activeSession.sessionId
    const nextTitle =
      activeSession.title === 'Nueva conversación'
        ? text.length > 36
          ? `${text.slice(0, 36)}…`
          : text
        : activeSession.title

    setSessions((prev) =>
      prev.map((s) =>
        s.sessionId === currentSessionId
          ? {
              ...s,
              title: nextTitle,
              updatedAt: Date.now(),
              messages: [...s.messages, userMsg],
            }
          : s,
      ),
    )

    setSending(true)
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          session_id: currentSessionId,
          message: text,
          user_profile: userProfile,
          page_url: typeof window !== 'undefined' ? window.location.href : pathname,
        }),
      })

      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean
        reply?: string
        error?: string
      }

      if (!res.ok || !data.ok || !data.reply) {
        setErrorMsg(
          data.error || 'No pudimos obtener respuesta de NORMA en este momento. Intenta nuevamente.',
        )
        return
      }

      const botMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        content: data.reply,
        createdAt: Date.now(),
      }

      setSessions((prev) =>
        prev.map((s) =>
          s.sessionId === currentSessionId
            ? {
                ...s,
                updatedAt: Date.now(),
                messages: [...s.messages, botMsg],
              }
            : s,
        ),
      )
      playSoftReplyChime()
    } catch {
      setErrorMsg('Error de conexión con el asistente. Intenta nuevamente.')
    } finally {
      setSending(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      void sendMessage()
    }
  }

  return (
    <>
      {/* Overlay bloqueador en mobile para impedir scroll e interacción con el sitio */}
      {open && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-[94] touch-none bg-[#061D54]/55 backdrop-blur-[2px] md:hidden"
        />
      )}

      <div ref={widgetRef} className="fixed right-4 bottom-4 z-[95] flex flex-col items-end sm:right-6 sm:bottom-6">
        {/* Ventana del Chat */}
        {open && activeSession && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Chat con NORMA"
            className="fixed inset-3 z-[96] flex flex-col overflow-hidden rounded-[24px] border-2 border-[#02F4FF] bg-white shadow-[0_16px_48px_rgba(6,29,84,0.32)] md:static md:inset-auto md:z-auto md:mb-3 md:h-[min(78dvh,590px)] md:w-[400px]"
          >
          {/* Cabecera */}
          <div className="flex shrink-0 items-center justify-between gap-2 bg-gradient-to-r from-[#061D54] to-[#0D40BA] px-4 py-3.5 text-white">
            <div className="flex min-w-0 items-center gap-3">
              <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border-2 border-[#02F4FF] bg-[#061D54]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={NORMA_AVATAR_URL}
                  alt="NORMA"
                  className="h-full w-full object-cover object-top"
                />
                <span className="absolute right-0 bottom-0 h-2.5 w-2.5 rounded-full border border-[#061D54] bg-[#22C55E]" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-[15px] font-bold leading-tight">NORMA</p>
                <p className="truncate text-[11.5px] text-[#02F4FF]">
                  Asistente Legal y Financiera
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                onClick={() => setShowSessionsDrawer((v) => !v)}
                title="Historial de chats"
                aria-label="Historial de chats"
                className={`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition ${
                  showSessionsDrawer ? 'bg-[#02F4FF] text-[#061D54]' : 'hover:bg-white/15'
                }`}
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
              </button>

              <button
                type="button"
                onClick={startNewChat}
                title="Nueva conversación"
                aria-label="Nueva conversación"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition hover:bg-white/15"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
              </button>

              <button
                type="button"
                onClick={() => setOpen(false)}
                title="Minimizar chat"
                aria-label="Minimizar chat"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition hover:bg-white/15"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
              </button>

              <button
                type="button"
                onClick={() => setOpen(false)}
                title="Cerrar chat"
                aria-label="Cerrar chat"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition hover:bg-white/15"
              >
                <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>
          </div>

          {/* Selector opcional de perfil */}
          <div className="flex shrink-0 items-center gap-1.5 overflow-x-auto border-b border-[#02F4FF]/30 bg-[#F7FDFF] px-3 py-2">
            <span className="shrink-0 text-[11px] font-semibold text-[#00204B]">Perfil:</span>
            {PROFILE_OPTIONS.map((opt) => {
              const selected = userProfile === opt
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setUserProfile(selected ? '' : opt)}
                  className={`shrink-0 cursor-pointer rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition ${
                    selected
                      ? 'bg-[#02F4FF] text-[#061D54]'
                      : 'border border-[#02F4FF]/60 bg-white text-[#00204B] hover:bg-[#EBFBFF]'
                  }`}
                >
                  {opt}
                </button>
              )
            })}
          </div>

          {/* Vista de Historial de Sesiones (múltiples session_id) o Conversación activa */}
          {showSessionsDrawer ? (
            <div className="flex flex-1 flex-col overflow-y-auto overscroll-contain bg-white p-3">
              <div className="mb-2 flex items-center justify-between">
                <p className="text-[12.5px] font-bold text-[#00204B]">
                  Tus conversaciones ({sessions.length})
                </p>
                <button
                  type="button"
                  onClick={startNewChat}
                  className="cursor-pointer rounded-full bg-[#02F4FF] px-3 py-1 text-[11.5px] font-semibold text-[#061D54] transition hover:brightness-105"
                >
                  + Nuevo chat
                </button>
              </div>

              <ul className="space-y-2">
                {sessions.map((s) => {
                  const isCurrent = s.sessionId === activeSession.sessionId
                  return (
                    <li
                      key={s.sessionId}
                      className={`flex items-center justify-between gap-2 rounded-[12px] border px-3 py-2.5 transition ${
                        isCurrent
                          ? 'border-[#02F4FF] bg-[#EBFBFF]'
                          : 'border-gray-200 bg-white hover:bg-gray-50'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setActiveSessionId(s.sessionId)
                          setShowSessionsDrawer(false)
                          setErrorMsg('')
                        }}
                        className="min-w-0 flex-1 cursor-pointer text-left"
                      >
                        <p className="truncate text-[13px] font-semibold text-[#00204B]">
                          {s.title}
                        </p>
                        <p className="mt-0.5 truncate text-[11px] text-[#6B7280]">
                          {s.messages.length} {s.messages.length === 1 ? 'mensaje' : 'mensajes'} ·{' '}
                          {formatSessionTime(s.updatedAt)}
                        </p>
                      </button>

                      <button
                        type="button"
                        onClick={() => deleteSession(s.sessionId)}
                        aria-label="Eliminar conversación"
                        className="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#6B7280] transition hover:bg-red-50 hover:text-red-600"
                      >
                        <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                          <line x1="18" y1="6" x2="6" y2="18" />
                          <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>
          ) : (
            <>
              {/* Mensajes */}
              <div className="flex-1 space-y-3 overflow-y-auto overscroll-contain bg-[#FAFDFF] px-3.5 py-4">
                {activeSession.messages.map((msg) => {
                  const isUser = msg.role === 'user'
                  return (
                    <div
                      key={msg.id}
                      className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[85%] rounded-[18px] px-3.5 py-2.5 shadow-sm ${
                          isUser
                            ? 'rounded-br-[4px] bg-[#00204B] text-[13.5px] leading-[1.5] text-white'
                            : 'rounded-bl-[4px] border border-[#02F4FF]/45 bg-white'
                        }`}
                      >
                        {isUser ? (
                          <p className="whitespace-pre-wrap">{msg.content}</p>
                        ) : (
                          <MarkdownMessage content={msg.content} />
                        )}
                      </div>
                    </div>
                  )
                })}

                {/* Sugerencias rápidas al inicio de un chat vacío */}
                {activeSession.messages.length === 1 && !sending && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {QUICK_PROMPTS.map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => void sendMessage(q)}
                        className="cursor-pointer rounded-full border border-[#02F4FF] bg-white px-3 py-1.5 text-left text-[12px] font-medium text-[#00204B] transition hover:bg-[#EBFBFF]"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                )}

                {sending && (
                  <div className="flex justify-start">
                    <div className="inline-flex items-center gap-2 rounded-[18px] rounded-bl-[4px] border border-[#02F4FF]/45 bg-white px-3.5 py-2.5 text-[12.5px] font-medium text-[#00204B] shadow-sm">
                      <span className="flex gap-1">
                        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#02F4FF] [animation-delay:-0.2s]" />
                        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#02F4FF] [animation-delay:-0.1s]" />
                        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#02F4FF]" />
                      </span>
                      <span>NORMA está escribiendo...</span>
                    </div>
                  </div>
                )}

                {errorMsg && (
                  <p
                    role="alert"
                    className="rounded-[12px] border border-red-200 bg-red-50 px-3 py-2 text-[12.5px] text-red-700"
                  >
                    {errorMsg}
                  </p>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Caja de escritura */}
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  void sendMessage()
                }}
                className="flex shrink-0 items-end gap-2 border-t border-[#02F4FF]/35 bg-white p-3"
              >
                <textarea
                  ref={inputRef}
                  rows={1}
                  value={input}
                  onChange={(e) => setInput(e.target.value.slice(0, 3000))}
                  onKeyDown={handleKeyDown}
                  placeholder="Escribe tu consulta aquí..."
                  disabled={sending}
                  className="max-h-[100px] min-h-[42px] min-w-0 flex-1 resize-none rounded-[14px] border border-[#9CA3AF] bg-white px-3.5 py-2.5 text-[13.5px] text-[#141414] outline-none placeholder:text-[#6B7280] focus:border-[#02F4FF] focus:ring-2 focus:ring-[#02F4FF]/25 disabled:opacity-60"
                />
                <button
                  type="submit"
                  disabled={sending || !input.trim()}
                  aria-label="Enviar mensaje"
                  className="inline-flex h-[42px] w-[42px] shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#02F4FF] text-[#061D54] shadow-sm transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-45"
                >
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="22" y1="2" x2="11" y2="13" />
                    <polygon points="22 2 15 22 11 13 2 9 22 2" />
                  </svg>
                </button>
              </form>
            </>
          )}
        </div>
      )}

      {/* Burbuja flotante de saludo tipo notificación push (diseño Figma) + avatar NORMA */}
      <div className={`relative flex items-end ${open ? 'hidden md:flex' : ''}`}>
        {!open && showGreetingBubble && (
          <div className="animate-norma-chat-pop relative mr-[-12px] mb-10 max-w-[235px]">
            <button
              type="button"
              onClick={() => {
                setShowGreetingBubble(false)
                setHasUnreadGreeting(false)
              }}
              aria-label="Ocultar saludo"
              className="absolute -top-2 -left-2 z-10 flex h-5 w-5 cursor-pointer items-center justify-center rounded-full bg-white text-[11px] font-bold text-[#00204B] shadow"
            >
              ×
            </button>
            <button
              type="button"
              onClick={() => {
                setOpen(true)
                setShowGreetingBubble(false)
                setHasUnreadGreeting(false)
              }}
              className="relative block cursor-pointer rounded-[14px] bg-[#00204B] px-4 py-2.5 text-left text-white shadow-[0_8px_22px_rgba(0,32,75,0.28)] transition hover:brightness-110"
            >
              <p className="text-[13px] font-bold leading-tight text-white">Hola, soy Norma.</p>
              <p className="mt-0.5 text-[11.5px] leading-snug text-white/90">
                ¿Cómo puedo ayudarte hoy?
              </p>
              {/* Cola inferior derecha de la burbuja (Figma 273:989) */}
              <svg
                aria-hidden="true"
                viewBox="0 0 18 14"
                className="pointer-events-none absolute -right-1.5 -bottom-1.5 h-3.5 w-[18px] text-[#00204B]"
                fill="currentColor"
              >
                <path d="M0 0 L14 0 L18 14 L2 10 Z" />
              </svg>
            </button>
          </div>
        )}

        <button
          type="button"
          onClick={() => {
            setOpen((v) => !v)
            setShowGreetingBubble(false)
            setHasUnreadGreeting(false)
          }}
          aria-label={open ? 'Cerrar chat con NORMA' : 'Abrir chat con NORMA'}
          className={`group relative flex cursor-pointer items-center justify-center rounded-full transition hover:scale-105 ${
            open
              ? 'h-[60px] w-[60px] border-2 border-[#02F4FF] bg-[#061D54] shadow-[0_8px_24px_rgba(6,29,84,0.35)]'
              : 'h-[78px] w-[78px] bg-transparent'
          }`}
        >
          {open ? (
            <svg className="h-6 w-6 text-[#02F4FF]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={NORMA_AVATAR_URL}
                alt="Habla con NORMA"
                className="h-full w-full object-contain drop-shadow-[0_4px_12px_rgba(0,106,232,0.28)]"
              />
              {hasUnreadGreeting && (
                <span className="absolute top-1.5 right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#02F4FF] text-[11px] font-bold text-[#061D54] shadow">
                  1
                </span>
              )}
              <span className="absolute right-2.5 bottom-2.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-[#22C55E]" />
            </>
          )}
        </button>
      </div>
      </div>
    </>
  )
}

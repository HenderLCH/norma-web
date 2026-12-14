'use client'

import React, { useEffect, useState } from 'react'

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

declare global {
  interface Window {
    __normaInstallPrompt?: BeforeInstallPromptEvent | null
  }
}

const DISMISS_STORAGE_KEY = 'norma_pwa_prompt_dismissed_at_v1'
const DISMISS_COOLDOWN_MS = 7 * 24 * 60 * 60 * 1000

function isStandaloneMode(): boolean {
  if (typeof window === 'undefined') return false
  const nav = window.navigator as Navigator & { standalone?: boolean }
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    nav.standalone === true
  )
}

function detectIos(): boolean {
  if (typeof navigator === 'undefined') return false
  return /iPhone|iPad|iPod/i.test(navigator.userAgent)
}

function detectMobileViewport(): boolean {
  if (typeof window === 'undefined') return false
  return window.innerWidth < 1024
}

export function PwaInstallBanner() {
  const [visible, setVisible] = useState(false)
  const [isIos, setIsIos] = useState(false)
  const [showInstructions, setShowInstructions] = useState(false)
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null)

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (isStandaloneMode() || !detectMobileViewport()) return

    try {
      const dismissedAt = Number(localStorage.getItem(DISMISS_STORAGE_KEY) || '0')
      if (dismissedAt > 0 && Date.now() - dismissedAt < DISMISS_COOLDOWN_MS) {
        return
      }
    } catch {
      // Ignore storage errors
    }

    const ios = detectIos()
    setIsIos(ios)

    if (!ios && window.__normaInstallPrompt) {
      setDeferredPrompt(window.__normaInstallPrompt)
      setVisible(true)
    }

    const onBeforeInstallPrompt = (e: Event) => {
      e.preventDefault()
      window.__normaInstallPrompt = e as BeforeInstallPromptEvent
      setDeferredPrompt(e as BeforeInstallPromptEvent)
      setVisible(true)
    }

    const onAppInstalled = () => {
      window.__normaInstallPrompt = null
      setVisible(false)
      setDeferredPrompt(null)
    }

    window.addEventListener('beforeinstallprompt', onBeforeInstallPrompt)
    window.addEventListener('appinstalled', onAppInstalled)

    // En iOS nunca existe beforeinstallprompt: mostramos el aviso amigable tras 2.5s
    const timer = setTimeout(() => {
      if (ios) {
        setVisible(true)
      }
    }, 2500)

    // En Android, si tras 4s no disparó beforeinstallprompt (por ejemplo túnel/navegador), mostrar opción con guía
    const androidFallbackTimer = setTimeout(() => {
      if (!ios) {
        setVisible(true)
      }
    }, 4000)

    return () => {
      clearTimeout(timer)
      clearTimeout(androidFallbackTimer)
      window.removeEventListener('beforeinstallprompt', onBeforeInstallPrompt)
      window.removeEventListener('appinstalled', onAppInstalled)
    }
  }, [])

  const handleDismiss = () => {
    setVisible(false)
    setShowInstructions(false)
    try {
      localStorage.setItem(DISMISS_STORAGE_KEY, String(Date.now()))
    } catch {
      // Ignore
    }
  }

  const handleInstallClick = async () => {
    const promptEvent = deferredPrompt || window.__normaInstallPrompt
    if (promptEvent) {
      await promptEvent.prompt()
      const choice = await promptEvent.userChoice
      if (choice.outcome === 'accepted') {
        setVisible(false)
      }
      window.__normaInstallPrompt = null
      setDeferredPrompt(null)
      return
    }
    setShowInstructions(true)
  }

  if (!visible) return null

  return (
    <div
      role="dialog"
      aria-label="Instalar aplicación NORMA"
      className="fixed inset-x-3 bottom-3 z-[98] mx-auto max-w-[440px] rounded-[20px] border-2 border-[#02F4FF] bg-[#061D54] p-4 text-white shadow-[0_14px_38px_rgba(6,29,84,0.38)] lg:hidden"
    >
      <div className="flex items-start gap-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/icons/icon-192x192.png"
          alt="NORMA"
          className="h-12 w-12 shrink-0 rounded-[12px] border border-[#02F4FF]/40 bg-white p-1 object-contain"
        />

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <p className="text-[14.5px] font-bold leading-snug text-white">
              Instala la app de NORMA
            </p>
            <button
              type="button"
              onClick={handleDismiss}
              aria-label="Cerrar aviso de instalación"
              className="inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-full text-white/80 transition hover:bg-white/15 hover:text-white"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>

          <p className="mt-0.5 text-[12.5px] leading-snug text-white/85">
            Accede más rápido desde tu pantalla de inicio sin abrir el navegador.
          </p>

          {(showInstructions || isIos) ? (
            <div className="mt-3 rounded-[12px] border border-[#02F4FF]/35 bg-[#00204B] p-3 text-[12px] leading-relaxed text-white/95">
              {isIos ? (
                <ol className="space-y-1.5">
                  <li className="flex items-center gap-2">
                    <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#02F4FF] text-[11px] font-bold text-[#061D54]">
                      1
                    </span>
                    <span>
                      Toca el botón <strong>Compartir</strong>{' '}
                      <svg
                        className="mb-0.5 inline h-4 w-4 text-[#02F4FF]"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
                        <polyline points="16 6 12 2 8 6" />
                        <line x1="12" y1="2" x2="12" y2="15" />
                      </svg>{' '}
                      en Safari.
                    </span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#02F4FF] text-[11px] font-bold text-[#061D54]">
                      2
                    </span>
                    <span>
                      Elige <strong>Agregar a inicio</strong> y confirma con{' '}
                      <strong>Agregar</strong>.
                    </span>
                  </li>
                </ol>
              ) : (
                <ol className="space-y-1.5">
                  <li className="flex items-center gap-2">
                    <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#02F4FF] text-[11px] font-bold text-[#061D54]">
                      1
                    </span>
                    <span>
                      Abre el menú <strong>⋮</strong> del navegador arriba a la derecha.
                    </span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#02F4FF] text-[11px] font-bold text-[#061D54]">
                      2
                    </span>
                    <span>
                      Toca <strong>Instalar aplicación</strong> o{' '}
                      <strong>Agregar a pantalla principal</strong>.
                    </span>
                  </li>
                </ol>
              )}
            </div>
          ) : (
            <div className="mt-3 flex items-center gap-2">
              <button
                type="button"
                onClick={() => void handleInstallClick()}
                className="inline-flex h-9 cursor-pointer items-center justify-center rounded-full bg-[#02F4FF] px-4 text-[12.5px] font-semibold text-[#061D54] transition hover:brightness-105"
              >
                Instalar app
              </button>
              <button
                type="button"
                onClick={handleDismiss}
                className="inline-flex h-9 cursor-pointer items-center justify-center rounded-full border border-white/25 px-3.5 text-[12.5px] font-medium text-white/85 transition hover:bg-white/10"
              >
                Ahora no
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

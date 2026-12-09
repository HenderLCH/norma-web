'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { createPortal } from 'react-dom'
import { ArrowRightIcon } from '@/src/styles/icons/icons'

const WELCOME_STORAGE_KEY = 'norma_welcome_modal_seen_v1'

function hasSeenWelcomeModal(): boolean {
  if (typeof window === 'undefined') return true
  try {
    if (localStorage.getItem(WELCOME_STORAGE_KEY) === '1') return true
  } catch {
    // Ignore storage errors
  }
  return document.cookie.split('; ').some((row) => row.startsWith(`${WELCOME_STORAGE_KEY}=1`))
}

function markWelcomeModalSeen(): void {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(WELCOME_STORAGE_KEY, '1')
  } catch {
    // Ignore storage errors
  }
  document.cookie = `${WELCOME_STORAGE_KEY}=1; path=/; max-age=31536000; SameSite=Lax`
}

export function WelcomeLaunchModal() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (hasSeenWelcomeModal()) return
    markWelcomeModalSeen()
    setOpen(true)
  }, [])

  useEffect(() => {
    if (!open) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  if (!open || typeof document === 'undefined') return null

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-launch-title"
      className="fixed inset-0 z-[130] flex items-center justify-center bg-black/60 p-4 backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) setOpen(false)
      }}
    >
      <div className="relative w-full max-w-[414px] overflow-hidden rounded-[22px] shadow-2xl">
        {/* Tarjeta visual de Figma (bordes cian, ondas superior/inferior y logo N) */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/welcome-modal-card.png"
          alt=""
          className="block h-auto w-full select-none"
        />

        {/* Botón cerrar discreto */}
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Cerrar bienvenida"
          className="absolute top-3.5 right-3.5 z-20 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/85 text-[#00204B] shadow-sm transition hover:bg-white"
        >
          <svg
            className="h-4.5 w-4.5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        {/* Contenido superpuesto alineado al diseño Figma */}
        <div className="absolute inset-x-0 top-[36%] bottom-[16%] flex flex-col justify-between px-6 sm:px-7">
          <div>
            <h2
              id="welcome-launch-title"
              className="text-[24px] font-bold leading-[1.12] text-[#00204B] sm:text-[30px]"
            >
              ¡Bienvenido a NORMA!
            </h2>
            <div className="mt-1.5 h-[6px] w-[41px] rounded-full bg-[#02F4FF]" />

            <p className="mt-4 text-justify text-[13.5px] font-normal leading-[1.75] text-[#141414] sm:text-[14px] sm:leading-[26px]">
              Sé parte de nuestro lanzamiento. Regístrate y descubre las clases que hemos preparado
              para ti.
            </p>

            <p className="mt-3 text-[13.5px] font-normal leading-[1.6] text-[#141414] sm:text-[14px]">
              ¡Comienza a aprender con NORMA!
            </p>
          </div>

          <div className="flex justify-center pt-2">
            <Link
              href="/academia"
              onClick={() => setOpen(false)}
              className="inline-flex h-[46px] min-w-[225px] items-center justify-center gap-2 rounded-full bg-[#02F4FF] px-6 text-[15px] font-semibold text-[#061D54] shadow-md transition hover:brightness-105 sm:h-[48px] sm:min-w-[235px] sm:text-[16px]"
            >
              <span>Registrarme ahora</span>
              <ArrowRightIcon className="h-5 w-5 shrink-0" />
            </Link>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  )
}

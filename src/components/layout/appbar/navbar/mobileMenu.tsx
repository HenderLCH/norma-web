'use client'

import React, { useState, useEffect } from 'react'
import type { HeaderDto } from '@/src/models/landingPage'
import { ArrowRightIcon } from '@/src/styles/icons/icons'

interface MobileMenuProps {
  headerNav: HeaderDto
}

export function MobileMenu({ headerNav }: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      document.documentElement.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
      document.documentElement.style.overflow = ''
    }

    return () => {
      document.body.style.overflow = ''
      document.documentElement.style.overflow = ''
    }
  }, [isOpen])

  const handleClose = () => {
    setIsOpen(false)
  }

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Abrir menú de navegación"
        aria-expanded={isOpen}
        className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white transition hover:bg-white/20"
      >
        <svg
          className="h-6 w-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="4" y1="6" x2="20" y2="6" />
          <line x1="4" y1="12" x2="20" y2="12" />
          <line x1="4" y1="18" x2="20" y2="18" />
        </svg>
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-[100] flex h-dvh w-screen flex-col bg-gradient-to-b from-[#061d54] via-[#061d54] to-[#0d40ba]">
          {/* Cabecera del menú móvil: Logo - Botón Cerrar */}
          <div className="flex h-[88px] shrink-0 items-center justify-between border-b border-white/10 px-6">
            <a
              href="#inicio"
              onClick={handleClose}
              className="relative block h-[60px] w-[170px] shrink-0"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={headerNav.logoUrl}
                alt="Logo"
                className="h-full w-full object-contain object-left"
              />
            </a>

            <button
              type="button"
              onClick={handleClose}
              aria-label="Cerrar menú de navegación"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white transition hover:bg-white/20"
            >
              <svg
                className="h-6 w-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.2}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>

          {/* Lista de enlaces y botón CTA centrados ocupando toda la pantalla */}
          <nav className="flex flex-1 flex-col items-center justify-center gap-7 px-6">
            {headerNav.navLinks?.map((lnk, idx) => (
              <a
                key={idx}
                href={lnk.href}
                onClick={handleClose}
                className="relative py-2 text-center text-[22px] font-semibold text-white transition hover:text-[#02F4FF]"
              >
                {lnk.label}
                {lnk.active && (
                  <span className="mx-auto mt-1.5 block h-[4px] w-[42px] rounded-full bg-[#02F4FF]" />
                )}
              </a>
            ))}

            <div className="mt-4 w-full max-w-[280px]">
              <a
                href={headerNav.ctaButtonUrl}
                onClick={handleClose}
                className="inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-full bg-[#02F4FF] px-6 text-[16px] font-semibold whitespace-nowrap text-[#061D54] shadow-lg transition hover:brightness-105"
              >
                <span>{headerNav.ctaButtonText}</span>
                <ArrowRightIcon className="h-5 w-5 shrink-0" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </div>
  )
}

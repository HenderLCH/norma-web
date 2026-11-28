'use client'

import React, { useState, useEffect, useRef, useCallback } from 'react'
import type { HeaderDto } from '@/src/models/landingPage'
import { ArrowRightIcon } from '@/src/styles/icons/icons'

interface NavClientProps {
  headerNav: HeaderDto
}

export function NavClient({ headerNav }: NavClientProps) {
  const navLinks = headerNav.navLinks || []
  const defaultIdx = Math.max(
    0,
    navLinks.findIndex((lnk) => lnk.active),
  )

  const [activeIdx, setActiveIdx] = useState<number>(defaultIdx)
  const [isOpen, setIsOpen] = useState(false)

  // Referencias para animar la barra deslizante en Desktop sin brincos
  const desktopNavRef = useRef<HTMLElement | null>(null)
  const desktopLinkRefs = useRef<(HTMLAnchorElement | null)[]>([])
  const [indicatorStyle, setIndicatorStyle] = useState<{ left: number; width: number; ready: boolean }>({
    left: 0,
    width: 42,
    ready: false,
  })

  // Bloqueo temporal del listener de scroll mientras ocurre un smooth scroll por clic
  const isProgrammaticScroll = useRef(false)
  const scrollTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const updateDesktopIndicator = useCallback((index: number) => {
    const navEl = desktopNavRef.current
    const linkEl = desktopLinkRefs.current[index]
    if (!navEl || !linkEl) return

    const navRect = navEl.getBoundingClientRect()
    const linkRect = linkEl.getBoundingClientRect()
    setIndicatorStyle({
      left: linkRect.left - navRect.left,
      width: Math.min(42, linkRect.width),
      ready: true,
    })
  }, [])

  // Recalcular posición de la línea azul en Desktop cuando cambia activeIdx o el tamaño de ventana
  useEffect(() => {
    updateDesktopIndicator(activeIdx)
    const onResize = () => updateDesktopIndicator(activeIdx)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [activeIdx, updateDesktopIndicator])

  // Sincronizar con el scroll natural del usuario (sin interferir cuando se hizo clic)
  useEffect(() => {
    if (window.location.hash) {
      const foundIdx = navLinks.findIndex((l) => l.href === window.location.hash)
      if (foundIdx !== -1) {
        setActiveIdx(foundIdx)
      }
    }

    const handleScroll = () => {
      if (isProgrammaticScroll.current) return

      const scrollY = window.scrollY
      if (scrollY < 100) {
        setActiveIdx(0)
        return
      }

      const offset = 180
      let matchedIdx = 0

      for (let i = 0; i < navLinks.length; i++) {
        const href = navLinks[i]?.href || ''
        if (href.startsWith('#') && href.length > 1) {
          const el = document.getElementById(href.slice(1))
          if (el) {
            const rect = el.getBoundingClientRect()
            if (rect.top <= offset) {
              matchedIdx = i
            }
          }
        }
      }

      setActiveIdx(matchedIdx)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [navLinks])

  // Bloquear scroll del documento cuando el menú móvil esté desplegado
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

  const scrollToSection = (href: string, index: number, closeMobile = false) => {
    setActiveIdx(index)

    isProgrammaticScroll.current = true
    if (scrollTimeoutRef.current) {
      clearTimeout(scrollTimeoutRef.current)
    }
    scrollTimeoutRef.current = setTimeout(() => {
      isProgrammaticScroll.current = false
    }, 950)

    const performScroll = () => {
      if (href.startsWith('#') && href.length > 1) {
        const targetId = href.slice(1)
        const targetEl = document.getElementById(targetId)
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
          window.history.pushState(null, '', href)
        }
      }
    }

    if (closeMobile) {
      // Liberar overflow inmediatamente antes de hacer scrollIntoView en mobile
      document.body.style.overflow = ''
      document.documentElement.style.overflow = ''
      setIsOpen(false)
      requestAnimationFrame(() => {
        performScroll()
      })
    } else {
      performScroll()
    }
  }

  return (
    <div className="mx-auto flex h-[88px] max-w-[1440px] items-center justify-between gap-4 px-5 lg:h-[113px] lg:px-8 xl:px-[63px]">
      {/* Logo */}
      <a
        href="#inicio"
        onClick={(e) => {
          e.preventDefault()
          scrollToSection('#inicio', 0, false)
        }}
        className="relative block h-[58px] w-[165px] shrink-0 lg:h-[72px] lg:w-[195px] xl:h-[84px] xl:w-[226px]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={headerNav.logoUrl}
          alt="Logo"
          className="h-full w-full object-contain object-left"
        />
      </a>

      {/* Navegación Desktop con barra deslizante continua */}
      <nav
        ref={desktopNavRef}
        className="relative hidden items-center lg:flex lg:gap-6 xl:gap-[45px]"
      >
        {navLinks.map((lnk, idx) => {
          const isCurrent = activeIdx === idx
          return (
            <a
              key={idx}
              ref={(el) => {
                desktopLinkRefs.current[idx] = el
              }}
              href={lnk.href}
              onClick={(e) => {
                if (lnk.href.startsWith('#')) {
                  e.preventDefault()
                  scrollToSection(lnk.href, idx, false)
                }
              }}
              className={`relative py-2 text-[15px] font-semibold whitespace-nowrap transition-colors duration-300 xl:text-[16px] ${
                isCurrent ? 'text-white' : 'text-white/90 hover:text-[#02F4FF]'
              }`}
            >
              {lnk.label}
            </a>
          )
        })}

        {/* Línea azul cian única que se desliza suavemente entre opciones */}
        <span
          className="pointer-events-none absolute -bottom-0.5 h-[5px] rounded-full bg-[#02F4FF] transition-all duration-300 ease-out"
          style={{
            left: `${indicatorStyle.left}px`,
            width: `${indicatorStyle.width}px`,
            opacity: indicatorStyle.ready ? 1 : 0,
          }}
        />
      </nav>

      {/* Botón CTA Desktop */}
      <a
        href={headerNav.ctaButtonUrl}
        onClick={(e) => {
          if (headerNav.ctaButtonUrl?.startsWith('#')) {
            e.preventDefault()
            scrollToSection(headerNav.ctaButtonUrl, activeIdx, false)
          }
        }}
        className="hidden h-[46px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#02F4FF] px-5 text-[15px] font-semibold whitespace-nowrap text-[#061D54] transition hover:brightness-105 lg:inline-flex xl:h-[48px] xl:min-w-[235px] xl:px-6 xl:text-[16px]"
      >
        <span>{headerNav.ctaButtonText}</span>
        <ArrowRightIcon className="h-5 w-5 shrink-0" />
      </a>

      {/* Botón Hamburguesa y Menú Pantalla Completa Mobile / Tablet (< lg) */}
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

        <div
          inert={!isOpen ? true : undefined}
          className={`fixed inset-0 z-[100] flex h-dvh w-screen flex-col bg-gradient-to-b from-[#061d54] via-[#061d54] to-[#0d40ba] transition-all duration-300 ease-in-out ${
            isOpen
              ? 'pointer-events-auto translate-y-0 opacity-100'
              : 'pointer-events-none -translate-y-3 opacity-0'
          }`}
        >
          {/* Cabecera del menú móvil: Logo - Botón Cerrar */}
          <div className="flex h-[88px] shrink-0 items-center justify-between border-b border-white/10 px-5">
            <a
              href="#inicio"
              onClick={(e) => {
                e.preventDefault()
                scrollToSection('#inicio', 0, true)
              }}
              className="relative block h-[58px] w-[165px] shrink-0"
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
              onClick={() => setIsOpen(false)}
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

          {/* Opciones de menú + Botón Únete a NORMA */}
          <nav className="flex flex-1 flex-col items-center justify-center gap-7 px-6">
            {navLinks.map((lnk, idx) => {
              const isCurrent = activeIdx === idx
              return (
                <a
                  key={idx}
                  href={lnk.href}
                  onClick={(e) => {
                    if (lnk.href.startsWith('#')) {
                      e.preventDefault()
                      scrollToSection(lnk.href, idx, true)
                    } else {
                      setActiveIdx(idx)
                      setIsOpen(false)
                    }
                  }}
                  className="relative inline-flex flex-col items-center py-1.5 text-center text-[22px] font-semibold text-white transition-colors duration-200 hover:text-[#02F4FF]"
                >
                  <span>{lnk.label}</span>
                  <span
                    className={`mt-1.5 block h-[4px] rounded-full bg-[#02F4FF] transition-all duration-300 ease-out ${
                      isCurrent ? 'w-[42px] opacity-100' : 'w-0 opacity-0'
                    }`}
                  />
                </a>
              )
            })}

            <div className="mt-4 w-full max-w-[280px]">
              <a
                href={headerNav.ctaButtonUrl}
                onClick={(e) => {
                  if (headerNav.ctaButtonUrl?.startsWith('#')) {
                    e.preventDefault()
                    scrollToSection(headerNav.ctaButtonUrl, activeIdx, true)
                  } else {
                    setIsOpen(false)
                  }
                }}
                className="inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-full bg-[#02F4FF] px-6 text-[16px] font-semibold whitespace-nowrap text-[#061D54] shadow-lg transition hover:brightness-105"
              >
                <span>{headerNav.ctaButtonText}</span>
                <ArrowRightIcon className="h-5 w-5 shrink-0" />
              </a>
            </div>
          </nav>
        </div>
      </div>
    </div>
  )
}

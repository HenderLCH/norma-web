'use client'

import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { HeaderDto } from '@/src/models/landingPage'
import { ArrowRightIcon } from '@/src/styles/icons/icons'

interface NavClientProps {
  headerNav: HeaderDto
}

function getHashFromHref(href: string): string | null {
  if (href.startsWith('#') && href.length > 1) return href.slice(1)
  if (href.startsWith('/#') && href.length > 2) return href.slice(2)
  return null
}

function normalizeNavHref(href: string): string {
  if (href === '#inicio') return '/'
  if (href === '#conocenos') return '/conocenos'
  if (href === '#servicios' || href === '/#servicios') return '/servicios'
  if (href === '#radar' || href === '/#radar') return '/radar-norma'
  if (href === '#academia' || href === '/#academia') return '/academia'
  if (href.startsWith('#')) return `/${href}`
  return href
}

export function NavClient({ headerNav }: NavClientProps) {
  const pathname = usePathname() || '/'
  const navLinks = useMemo(
    () =>
      (headerNav.navLinks || []).map((lnk) => ({
        ...lnk,
        href: normalizeNavHref(lnk.href),
      })),
    [headerNav.navLinks],
  )

  const getIndexForPathname = useCallback(
    (currentPath: string): number => {
      const effectivePath =
        currentPath === '/inscripcion' || currentPath.startsWith('/inscripcion/')
          ? '/academia'
          : currentPath

      const exactIdx = navLinks.findIndex((lnk) => {
        if (lnk.href === '/') return effectivePath === '/'
        if (lnk.href.startsWith('/') && !lnk.href.includes('#')) {
          return effectivePath === lnk.href || effectivePath.startsWith(`${lnk.href}/`)
        }
        return false
      })
      if (exactIdx !== -1) return exactIdx
      const fallback = navLinks.findIndex((lnk) => lnk.active)
      return fallback !== -1 ? fallback : 0
    },
    [navLinks],
  )

  const [activeIdx, setActiveIdx] = useState<number>(() => getIndexForPathname(pathname))
  const [isOpen, setIsOpen] = useState(false)

  const desktopNavRef = useRef<HTMLElement | null>(null)
  const desktopLinkRefs = useRef<(HTMLAnchorElement | null)[]>([])
  const [indicatorStyle, setIndicatorStyle] = useState<{ left: number; width: number; ready: boolean }>({
    left: 0,
    width: 42,
    ready: false,
  })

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
      width: linkRect.width,
      ready: true,
    })
  }, [])

  // Sincronizar índice activo al cambiar de ruta (/, /conocenos, etc.)
  useEffect(() => {
    setActiveIdx(getIndexForPathname(pathname))
  }, [pathname, getIndexForPathname])

  // Cerrar el menú móvil únicamente cuando cambia la ruta
  useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  // Recalcular posición de la barra azul en Desktop
  useEffect(() => {
    updateDesktopIndicator(activeIdx)
    const onResize = () => updateDesktopIndicator(activeIdx)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [activeIdx, pathname, updateDesktopIndicator])

  // En Home (/), actualizar el indicador con scroll solo si hay secciones con ancla en la misma página
  useEffect(() => {
    if (pathname !== '/') return

    const handleScroll = () => {
      if (isProgrammaticScroll.current) return

      const scrollY = window.scrollY
      if (scrollY < 100) {
        setActiveIdx(getIndexForPathname('/'))
        return
      }

      const offset = 180
      let matchedIdx = getIndexForPathname('/')

      for (let i = 0; i < navLinks.length; i++) {
        const hashId = getHashFromHref(navLinks[i]?.href || '')
        if (hashId) {
          const el = document.getElementById(hashId)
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
  }, [pathname, navLinks, getIndexForPathname])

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

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    index: number,
    closeMobile = false,
  ) => {
    const hashId = getHashFromHref(href)

    // Si estamos en Home (/) y el enlace apunta a una sección de Home (/#servicios, etc.)
    if (pathname === '/' && (hashId || href === '/')) {
      e.preventDefault()
      setActiveIdx(index)

      isProgrammaticScroll.current = true
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current)
      scrollTimeoutRef.current = setTimeout(() => {
        isProgrammaticScroll.current = false
      }, 950)

      const performScroll = () => {
        if (href === '/') {
          window.scrollTo({ top: 0, behavior: 'smooth' })
          window.history.pushState(null, '', '/')
        } else if (hashId) {
          const targetEl = document.getElementById(hashId)
          if (targetEl) {
            targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
            window.history.pushState(null, '', `/#${hashId}`)
          }
        }
      }

      if (closeMobile) {
        document.body.style.overflow = ''
        document.documentElement.style.overflow = ''
        setIsOpen(false)
        requestAnimationFrame(() => performScroll())
      } else {
        performScroll()
      }
      return
    }

    // Navegación hacia otra vista (/conocenos, /, etc.):
    // No movemos la barra aquí; se moverá automáticamente cuando pathname cambie a la nueva vista.
    if (closeMobile) {
      document.body.style.overflow = ''
      document.documentElement.style.overflow = ''
      setIsOpen(false)
    }
  }

  const ctaHref = normalizeNavHref(headerNav.ctaButtonUrl || '/unete-a-norma')
  const lightHeaderLogoUrl = headerNav.logoUrl || '/images/norma-logo-light.png'
  const darkHeaderLogoUrl =
    'https://pub-3cfc0572f6a6402ea1afb9ba6dae19ec.r2.dev/norma-logo-claro.png?v=5'

  return (
    <div className="mx-auto flex h-[88px] max-w-[1440px] items-center justify-between gap-4 px-5 lg:h-[113px] lg:px-8 xl:px-[63px]">
      {/* Logo */}
      <Link
        href="/"
        onClick={(e) => handleLinkClick(e, '/', 0, false)}
        className="relative block h-[58px] w-[165px] shrink-0 lg:h-[72px] lg:w-[195px] xl:h-[84px] xl:w-[226px]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={lightHeaderLogoUrl}
          alt="Logo NORMA"
          className="h-full w-full object-contain object-left"
        />
      </Link>

      {/* Navegación Desktop con barra deslizante continua */}
      <nav
        ref={desktopNavRef}
        className="relative hidden items-center lg:flex lg:gap-6 xl:gap-[45px]"
      >
        {navLinks.map((lnk, idx) => {
          const isCurrent = activeIdx === idx
          return (
            <Link
              key={idx}
              ref={(el) => {
                desktopLinkRefs.current[idx] = el
              }}
              href={lnk.href}
              onClick={(e) => handleLinkClick(e, lnk.href, idx, false)}
              className="relative py-2 text-[15px] font-semibold whitespace-nowrap text-[#00204B] transition-colors duration-300 hover:text-[#0D40BA] xl:text-[16px]"
            >
              {lnk.label}
            </Link>
          )
        })}

        {/* Línea azul cian que se desliza suavemente y toma el ancho de la opción activa */}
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
      <Link
        href={ctaHref}
        onClick={(e) => handleLinkClick(e, ctaHref, activeIdx, false)}
        className="hidden h-[46px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#02F4FF] px-5 text-[15px] font-semibold whitespace-nowrap text-[#061D54] transition hover:brightness-105 lg:inline-flex xl:h-[48px] xl:min-w-[235px] xl:px-6 xl:text-[16px]"
      >
        <span>{headerNav.ctaButtonText}</span>
        <ArrowRightIcon className="h-5 w-5 shrink-0" />
      </Link>

      {/* Botón Hamburguesa y Menú Pantalla Completa Mobile / Tablet (< lg) */}
      <div className="lg:hidden">
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Abrir menú de navegación"
          aria-expanded={isOpen}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#00204B]/20 bg-[#F5F9FF] text-[#00204B] transition hover:bg-[#EBF4FF]"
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
            <Link
              href="/"
              onClick={(e) => handleLinkClick(e, '/', 0, true)}
              className="relative block h-[58px] w-[165px] shrink-0"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={darkHeaderLogoUrl}
                alt="Logo NORMA"
                className="h-full w-full object-contain object-left"
              />
            </Link>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Cerrar menú de navegación"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#00204B]/20 bg-[#F5F9FF] text-[#00204B] transition hover:bg-[#EBF4FF]"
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
                <Link
                  key={idx}
                  href={lnk.href}
                  onClick={(e) => handleLinkClick(e, lnk.href, idx, true)}
                  className="relative inline-flex flex-col items-center py-1.5 text-center text-[22px] font-semibold text-white transition-colors duration-200 hover:text-[#02F4FF]"
                >
                  <span>{lnk.label}</span>
                  <span
                    className={`mt-1.5 block h-[4px] rounded-full bg-[#02F4FF] transition-all duration-300 ease-out ${
                      isCurrent ? 'w-full opacity-100' : 'w-0 opacity-0'
                    }`}
                  />
                </Link>
              )
            })}

            <div className="mt-4 w-full max-w-[280px]">
              <Link
                href={ctaHref}
                onClick={(e) => handleLinkClick(e, ctaHref, activeIdx, true)}
                className="inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-full bg-[#02F4FF] px-6 text-[16px] font-semibold whitespace-nowrap text-[#061D54] shadow-lg transition hover:brightness-105"
              >
                <span>{headerNav.ctaButtonText}</span>
                <ArrowRightIcon className="h-5 w-5 shrink-0" />
              </Link>
            </div>
          </nav>
        </div>
      </div>
    </div>
  )
}

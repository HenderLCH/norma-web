'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import type { LegalPageDto } from '@/src/models/legalPage'
import { RichTextBlock } from '@/src/components/shared/richTextBlock'

interface LegalPageViewProps {
  page: LegalPageDto
  showCookiePreferencesButton?: boolean
}

function formatLongDate(iso?: string): string {
  if (!iso) return ''
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  return new Intl.DateTimeFormat('es-ES', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(d)
}

export function LegalPageView({
  page,
  showCookiePreferencesButton = false,
}: LegalPageViewProps) {
  const sections = page.sections || []
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-section-idx'))
            if (Number.isFinite(idx)) {
              setActiveIndex(idx)
            }
          }
        }
      },
      {
        rootMargin: '-110px 0px -60% 0px',
        threshold: 0.1,
      },
    )

    sections.forEach((_, idx) => {
      const el = document.getElementById(`seccion-${idx + 1}`)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [sections])

  const formattedDate = formatLongDate(page.updatedAt)

  const handleOpenCookiePreferences = () => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('norma:open-cookie-preferences'))
    }
  }

  return (
    <article className="mx-auto w-full max-w-[1440px] px-6 pt-8 pb-20 lg:px-12 lg:pt-10 lg:pb-24 xl:px-[85px]">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[14px] text-[#4A5568]">
        <Link href="/" className="transition hover:text-[#00204B]">
          Inicio
        </Link>
        <span aria-hidden="true" className="text-[#94A3B8]">
          &rsaquo;
        </span>
        <span className="font-medium text-[#00204B]">{page.title}</span>
      </nav>

      {/* Layout 2 columnas: Contenido principal + Índice "En esta página" */}
      <div className="mt-6 grid items-start gap-10 lg:grid-cols-[1fr_320px] xl:grid-cols-[1fr_380px] xl:gap-16">
        {/* Columna Izquierda */}
        <div className="min-w-0">
          <h1 className="text-[32px] font-bold leading-[1.12] text-[#00204B] sm:text-[42px] xl:text-[46px]">
            {page.title}
          </h1>
          <div className="mt-1.5 h-[5px] w-[42px] rounded-full bg-[#02F4FF]" />

          {page.subtitle && (
            <RichTextBlock
              text={page.subtitle}
              className="mt-4 text-[16px] font-normal leading-[1.6] text-[#141414] sm:text-[17px]"
            />
          )}

          {formattedDate && (
            <p className="mt-2 text-[15px] text-[#141414]">
              <strong className="font-bold text-[#00204B]">Última actualización:</strong>{' '}
              {formattedDate}.
            </p>
          )}

          <div className="my-6 h-px w-full bg-[#02F4FF]/65" />

          {page.introText && (
            <p className="text-[16px] font-normal leading-[1.7] text-[#141414] sm:text-[17px]">
              {page.introText}
            </p>
          )}

          {/* Secciones numeradas */}
          <div className="mt-9 space-y-9">
            {sections.map((section, idx) => (
              <section
                key={section.id || idx}
                id={`seccion-${idx + 1}`}
                data-section-idx={idx}
                className="scroll-mt-28"
              >
                <h2 className="text-[22px] font-bold leading-snug text-[#00204B] sm:text-[26px]">
                  {section.title}
                </h2>
                <RichTextBlock
                  text={section.body}
                  className="mt-2.5 text-[15.5px] font-normal leading-[1.7] text-[#141414] sm:text-[16.5px]"
                />

                {section.bullets && section.bullets.length > 0 && (
                  <ul className="mt-3 list-disc space-y-1.5 pl-6 text-[15.5px] leading-[1.65] text-[#141414] sm:text-[16.5px]">
                    {section.bullets.map((bullet, bIdx) => (
                      <li key={bullet.id || bIdx}>{bullet.text}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {showCookiePreferencesButton && (
            <div className="mt-10">
              <button
                type="button"
                onClick={handleOpenCookiePreferences}
                className="inline-flex h-[46px] cursor-pointer items-center justify-center rounded-full bg-[#02F4FF] px-7 text-[15px] font-semibold text-[#061D54] shadow-sm transition hover:brightness-105"
              >
                Configurar preferencias de cookies
              </button>
            </div>
          )}
        </div>

        {/* Columna Derecha (en mobile aparece primero): Tarjeta "En esta página" */}
        {sections.length > 0 && (
          <aside className="order-first w-full rounded-[24px] border border-[#02F4FF] bg-[#F7FDFF] p-6 shadow-[0px_4px_14px_rgba(2,244,255,0.12)] lg:order-last lg:sticky lg:top-28 xl:p-7">
            <h2 className="text-[22px] font-bold leading-snug text-[#00204B] xl:text-[24px]">
              En esta página
            </h2>

            <nav aria-label="Índice de secciones" className="mt-4 flex flex-col gap-1.5">
              {sections.map((section, idx) => {
                const isActive = activeIndex === idx
                return (
                  <a
                    key={section.id || idx}
                    href={`#seccion-${idx + 1}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`block rounded-r-[10px] px-3.5 py-2.5 text-[15px] font-semibold leading-snug transition ${
                      isActive
                        ? 'border-l-4 border-[#007BFF] bg-[#D2E2FA] text-[#00204B]'
                        : 'border-l-4 border-transparent text-[#00204B] hover:bg-[#EBF4FF]'
                    }`}
                  >
                    {section.title}
                  </a>
                )
              })}
            </nav>
          </aside>
        )}
      </div>
    </article>
  )
}

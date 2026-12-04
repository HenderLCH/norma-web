'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import cookieConsentConfig from '@/src/config/cookieConsentConfig.json'
import {
  readCookieConsent,
  saveCookieConsent,
  type CookieCategoryKey,
} from '@/src/lib/cookieConsent'

type ModalView = 'hidden' | 'banner' | 'preferences'

export function CookieConsentModal() {
  const { alwaysShowForTesting, banner, preferences } = cookieConsentConfig

  const [view, setView] = useState<ModalView>('hidden')
  const [entered, setEntered] = useState(false)
  const [toggles, setToggles] = useState<Record<CookieCategoryKey, boolean>>({
    necessary: true,
    analytics: true,
    personalization: true,
    marketing: false,
  })

  useEffect(() => {
    const saved = readCookieConsent()
    if (saved) {
      setToggles({
        necessary: true,
        analytics: saved.analytics,
        personalization: saved.personalization,
        marketing: saved.marketing,
      })
      if (alwaysShowForTesting) {
        setView('banner')
      }
    } else {
      setView('banner')
    }
  }, [alwaysShowForTesting])

  useEffect(() => {
    const handleOpenPreferences = () => setView('preferences')
    window.addEventListener('norma:open-cookie-preferences', handleOpenPreferences)
    return () => window.removeEventListener('norma:open-cookie-preferences', handleOpenPreferences)
  }, [])

  useEffect(() => {
    if (view === 'hidden') {
      setEntered(false)
      return
    }
    setEntered(false)
    const frame = requestAnimationFrame(() => setEntered(true))
    return () => cancelAnimationFrame(frame)
  }, [view])

  if (view === 'hidden') {
    return null
  }

  const handleAcceptAll = () => {
    const next = { analytics: true, personalization: true, marketing: true }
    setToggles({ necessary: true, ...next })
    saveCookieConsent(next)
    setView('hidden')
  }

  const handleRejectOptional = () => {
    const next = { analytics: false, personalization: false, marketing: false }
    setToggles({ necessary: true, ...next })
    saveCookieConsent(next)
    setView('hidden')
  }

  const handleSavePreferences = () => {
    saveCookieConsent({
      analytics: toggles.analytics,
      personalization: toggles.personalization,
      marketing: toggles.marketing,
    })
    setView('hidden')
  }

  const toggleCategory = (key: CookieCategoryKey) => {
    if (key === 'necessary') return
    setToggles((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  if (view === 'banner') {
    return (
      <div
        role="dialog"
        aria-modal="false"
        aria-labelledby="cookie-banner-title"
        className={`fixed right-4 bottom-4 left-4 z-[110] transition-all duration-300 ease-out sm:right-auto sm:bottom-6 sm:left-6 sm:w-[calc(100vw-3rem)] sm:max-w-[720px] ${
          entered ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}
      >
        <div className="relative w-full rounded-[28px] border border-[#02F4FF] bg-white px-5 py-6 shadow-[0px_12px_36px_rgba(0,32,75,0.24)] sm:rounded-[34px] sm:px-8 sm:py-7">
          {/* Botón cerrar */}
          <button
            type="button"
            onClick={() => setView('hidden')}
            aria-label="Cerrar aviso de cookies"
            className="absolute top-4 right-4 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#141414] transition hover:bg-gray-100 sm:top-5 sm:right-5"
          >
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>

          {/* Contenido superior: ilustración + texto */}
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-center sm:gap-6">
            <div className="h-[104px] w-[104px] shrink-0 sm:h-[136px] sm:w-[136px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={banner.iconUrl}
                alt="Uso de cookies"
                className="h-full w-full object-contain"
              />
            </div>

            <div className="min-w-0 flex-1 text-center sm:pr-6 sm:text-left">
              <div className="inline-block text-left">
                <h2
                  id="cookie-banner-title"
                  className="text-[24px] font-bold leading-tight text-[#00204B] sm:text-[30px]"
                >
                  {banner.title}
                </h2>
                <div className="mt-1 h-[5px] w-[40px] rounded-full bg-[#02F4FF]" />
              </div>

              <p className="mt-2.5 text-[13.5px] leading-[1.48] text-[#141414] sm:text-[14px]">
                {banner.descriptionPrefix}
                <Link
                  href={banner.policyLinkUrl}
                  onClick={() => setView('hidden')}
                  className="font-medium text-[#0787FF] underline hover:text-[#00204B]"
                >
                  {banner.policyLinkText}
                </Link>
              </p>
            </div>
          </div>

          {/* Botones de acción */}
          <div className="mt-5 flex flex-col items-stretch justify-between gap-2.5 sm:flex-row sm:items-center sm:gap-3">
            <button
              type="button"
              onClick={handleAcceptAll}
              className="inline-flex h-[46px] cursor-pointer items-center justify-center rounded-full bg-[#02F4FF] px-6 text-[14.5px] font-semibold whitespace-nowrap text-[#061D54] shadow-sm transition hover:brightness-105"
            >
              {banner.acceptAllText}
            </button>

            <button
              type="button"
              onClick={() => setView('preferences')}
              className="inline-flex h-[46px] cursor-pointer items-center justify-center rounded-full border border-[#00204B] bg-white px-5 text-[14.5px] font-semibold whitespace-nowrap text-[#00204B] transition hover:bg-[#00204B] hover:text-white"
            >
              {banner.configureText}
            </button>

            <button
              type="button"
              onClick={handleRejectOptional}
              className="inline-flex h-[46px] cursor-pointer items-center justify-center rounded-full border border-[#00204B] bg-white px-5 text-[14.5px] font-semibold whitespace-nowrap text-[#00204B] transition hover:bg-[#00204B] hover:text-white"
            >
              {banner.rejectOptionalText}
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cookie-prefs-title"
      className="fixed inset-0 z-[110] flex items-end justify-center bg-black/45 p-4 backdrop-blur-[2px] sm:items-center"
      onClick={(e) => {
        if (e.target === e.currentTarget) setView('banner')
      }}
    >
      <div
        className={`relative max-h-[92vh] w-full max-w-[746px] overflow-y-auto rounded-[28px] border border-[#02F4FF] bg-white px-6 py-7 shadow-[0px_10px_34px_rgba(0,32,75,0.22)] transition-all duration-300 ease-out sm:rounded-[36px] sm:px-10 sm:py-8 ${
          entered ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}
      >
          {/* Botón cerrar */}
          <button
            type="button"
            onClick={() => setView('hidden')}
            aria-label="Cerrar preferencias de cookies"
            className="absolute top-5 right-5 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#141414] transition hover:bg-gray-100 sm:top-6 sm:right-6"
          >
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>

          {/* Encabezado */}
          <h2
            id="cookie-prefs-title"
            className="pr-8 text-[26px] font-bold leading-tight text-[#00204B] sm:text-[32px]"
          >
            {preferences.title}
          </h2>
          <div className="mt-1.5 h-[5px] w-[40px] rounded-full bg-[#02F4FF]" />

          {/* Lista de categorías */}
          <div className="mt-5 space-y-3.5">
            {preferences.categories.map((cat) => {
              const key = cat.key as CookieCategoryKey
              const isEnabled = toggles[key]

              return (
                <div
                  key={cat.key}
                  className="flex items-center justify-between gap-4 rounded-[20px] border border-[#02F4FF] bg-[#EDF7FF] px-5 py-3.5 shadow-[0px_3px_6px_rgba(0,0,0,0.06)]"
                >
                  <div className="min-w-0 flex-1">
                    <h3 className="text-[16px] font-bold leading-snug text-[#00204B] sm:text-[18px]">
                      {cat.title}
                    </h3>
                    <p className="mt-0.5 text-[13px] leading-[1.4] text-[#141414] sm:text-[13.5px]">
                      {cat.description}
                    </p>
                  </div>

                  {cat.required ? (
                    <span className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#C4C4C4] px-3.5 py-1.5 text-center text-[11.5px] font-medium leading-tight text-[#141414]">
                      {preferences.alwaysActiveLabel}
                    </span>
                  ) : (
                    <button
                      type="button"
                      role="switch"
                      aria-checked={isEnabled}
                      aria-label={cat.title}
                      onClick={() => toggleCategory(key)}
                      className={`relative inline-flex h-[32px] w-[62px] shrink-0 cursor-pointer items-center rounded-full p-[3px] transition-colors duration-200 ${
                        isEnabled ? 'bg-[#007BFF]' : 'bg-[#C4C4C4]'
                      }`}
                    >
                      <span
                        className={`inline-block h-[26px] w-[26px] rounded-full bg-white shadow transition-transform duration-200 ${
                          isEnabled ? 'translate-x-[30px]' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  )}
                </div>
              )
            })}
          </div>

          {/* Botones inferiores */}
          <div className="mt-7 flex flex-col-reverse items-stretch justify-end gap-3.5 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={() => setView('banner')}
              className="inline-flex h-[46px] min-w-[140px] cursor-pointer items-center justify-center rounded-full bg-[#02F4FF] px-7 text-[15px] font-semibold text-[#061D54] shadow-sm transition hover:brightness-105"
            >
              {preferences.cancelText}
            </button>

            <button
              type="button"
              onClick={handleSavePreferences}
              className="inline-flex h-[46px] min-w-[210px] cursor-pointer items-center justify-center rounded-full border border-[#00204B] bg-white px-7 text-[15px] font-semibold text-[#00204B] transition hover:bg-[#00204B] hover:text-white"
            >
              {preferences.saveText}
            </button>
          </div>
        </div>
    </div>
  )
}

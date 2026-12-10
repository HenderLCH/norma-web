'use client'

import React, { useEffect, useRef, useState } from 'react'
import launchConfig from '@/src/config/launchCountdownConfig.json'

interface TimeParts {
  days: number
  hours: number
  minutes: number
  seconds: number
}

function splitRemaining(ms: number): TimeParts {
  const totalSeconds = Math.max(0, Math.ceil(ms / 1000))
  const days = Math.floor(totalSeconds / 86400)
  const hours = Math.floor((totalSeconds % 86400) / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60
  return { days, hours, minutes, seconds }
}

function pad2(n: number): string {
  return String(n).padStart(2, '0')
}

export function LaunchCountdownView() {
  const isTestMode = launchConfig.mode === 'test'
  const effectiveCookieName = `${launchConfig.cookieName}_${launchConfig.mode}`
  const [remainingMs, setRemainingMs] = useState<number>(() =>
    isTestMode
      ? launchConfig.testDurationSeconds * 1000
      : Math.max(0, Date.parse(launchConfig.targetDateIso) - Date.now()),
  )
  const completedRef = useRef(false)

  useEffect(() => {
    let targetMs: number

    if (isTestMode) {
      const storageKey = `${effectiveCookieName}_end`
      const storedEnd = Number(sessionStorage.getItem(storageKey) || '0')
      const now = Date.now()
      if (storedEnd > now) {
        targetMs = storedEnd
      } else {
        targetMs = now + launchConfig.testDurationSeconds * 1000
        sessionStorage.setItem(storageKey, String(targetMs))
      }
    } else {
      targetMs = Date.parse(launchConfig.targetDateIso)
    }

    const finishAndReload = () => {
      if (completedRef.current) return
      completedRef.current = true
      document.cookie = `${effectiveCookieName}=1; path=/; max-age=31536000; SameSite=Lax`
      try {
        localStorage.setItem(effectiveCookieName, '1')
        sessionStorage.removeItem(`${effectiveCookieName}_end`)
        if (isTestMode) {
          localStorage.removeItem('norma_welcome_modal_seen_v1')
          document.cookie = 'norma_welcome_modal_seen_v1=; path=/; max-age=0'
        }
      } catch {
        // Ignore storage restrictions
      }
      window.location.reload()
    }

    const tick = () => {
      const diff = targetMs - Date.now()
      if (diff <= 0) {
        setRemainingMs(0)
        finishAndReload()
        return
      }
      setRemainingMs(diff)
    }

    tick()
    const timer = setInterval(tick, 250)
    return () => clearInterval(timer)
  }, [isTestMode, effectiveCookieName])

  const { days, hours, minutes, seconds } = splitRemaining(remainingMs)

  const units = [
    { label: 'DÍAS', value: pad2(days) },
    { label: 'HORAS', value: pad2(hours) },
    { label: 'MINUTOS', value: pad2(minutes) },
    { label: 'SEGUNDOS', value: pad2(seconds) },
  ]

  return (
    <main className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-white text-[#00204B]">
      {/* Onda decorativa superior izquierda */}
      <svg
        viewBox="0 0 420 180"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 h-[62px] w-[150px] sm:h-[105px] sm:w-[240px] lg:h-[155px] lg:w-[360px]"
      >
        <path d="M0 0H420C325 75 180 132 0 156V0Z" fill="#02F4FF" />
        <path d="M0 0H365C265 65 135 112 0 132V0Z" fill="#00204B" />
      </svg>

      {/* Onda decorativa inferior izquierda */}
      <svg
        viewBox="0 0 720 160"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-[68px] w-[260px] sm:h-[125px] sm:w-[540px] lg:h-[160px] lg:w-[720px]"
      >
        <path d="M0 15C190 5 410 55 720 160H0V15Z" fill="#02F4FF" />
        <path d="M0 38C175 28 380 78 650 160H0V38Z" fill="#00204B" />
      </svg>

      {/* Onda decorativa inferior derecha */}
      <svg
        viewBox="0 0 540 200"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-[78px] w-[190px] sm:h-[155px] sm:w-[400px] lg:h-[200px] lg:w-[540px]"
      >
        <path d="M540 0C425 90 270 150 90 200H540V0Z" fill="#02F4FF" />
        <path d="M540 28C430 110 295 164 135 200H540V28Z" fill="#00204B" />
      </svg>

      {/* Barra superior: en mobile se apila centrado; en tablet/desktop grid de 3 columnas para centrar la fecha exacto sin chocar con la onda */}
      <header className="relative z-10 mx-auto flex w-full max-w-[1360px] flex-col-reverse items-center gap-2.5 px-5 pt-10 sm:grid sm:grid-cols-[1fr_auto_1fr] sm:items-center sm:gap-4 sm:px-10 sm:pt-8 lg:px-14">
        <div className="hidden sm:block" />

        <p className="text-center text-[15px] font-medium tracking-[0.04em] whitespace-nowrap text-[#141414] sm:text-[17px] lg:text-[19px]">
          {launchConfig.topLabel}
        </p>

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={launchConfig.logoUrl}
          alt="NORMA"
          className="h-[72px] w-auto shrink-0 object-contain sm:h-[88px] sm:justify-self-end lg:h-[100px]"
        />
      </header>

      {/* Contenido central */}
      <section className="relative z-10 mx-auto flex w-full max-w-[1040px] flex-1 flex-col items-center justify-center px-5 py-8 text-center sm:px-8">
        <div className="inline-block max-w-full text-center">
          <div className="inline-block text-center sm:text-left">
            <h1 className="text-[24px] font-bold leading-[1.18] text-[#00204B] sm:text-[36px] lg:text-[42px]">
              {launchConfig.headline}
            </h1>
            <div className="mx-auto mt-1.5 h-[5px] w-[52px] rounded-full bg-[#02F4FF] sm:mx-0" />
          </div>
        </div>

        <p className="mt-4 max-w-[820px] text-[15px] font-normal leading-relaxed text-[#141414] sm:text-[18px] lg:text-[20px]">
          {launchConfig.subtitle}
        </p>

        {/* 4 Tarjetas del Timer */}
        <div className="mt-8 grid w-full max-w-[780px] grid-cols-2 gap-3.5 sm:mt-10 sm:grid-cols-4 sm:gap-5">
          {units.map((unit) => (
            <div
              key={unit.label}
              className="flex flex-col items-center justify-center rounded-[16px] border-[1.5px] border-[#02F4FF] bg-white px-3 py-5 shadow-[0_4px_16px_rgba(2,244,255,0.08)] sm:rounded-[18px] sm:py-6"
            >
              <span
                suppressHydrationWarning
                className="text-[40px] font-bold leading-none tracking-tight text-[#00204B] tabular-nums sm:text-[52px] lg:text-[58px]"
              >
                {unit.value}
              </span>
              <span className="mt-2.5 text-[13px] font-medium tracking-[0.06em] text-[#141414] uppercase sm:text-[15px]">
                {unit.label}
              </span>
            </div>
          ))}
        </div>

        {/* Botón CTA justo debajo del contador */}
        <div className="mt-8 sm:mt-10">
          <a
            href={launchConfig.ctaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-[48px] cursor-pointer items-center justify-center rounded-full bg-[#02F4FF] px-8 text-[15.5px] font-semibold text-[#061D54] shadow-[0_6px_18px_rgba(2,244,255,0.3)] transition hover:brightness-105 sm:h-[50px] sm:px-9 sm:text-[16px]"
          >
            {launchConfig.ctaText}
          </a>
        </div>

        {/* Tagline inferior */}
        <div className="mt-8 inline-block text-center sm:mt-10 sm:text-left">
          <h2 className="text-[22px] font-bold leading-tight text-[#00204B] sm:text-[30px] lg:text-[34px]">
            {launchConfig.tagline}
          </h2>
          <div className="mx-auto mt-1.5 h-[5px] w-[50px] rounded-full bg-[#02F4FF] sm:mx-0" />
        </div>
      </section>

      <div className="h-8 sm:h-12" />
    </main>
  )
}

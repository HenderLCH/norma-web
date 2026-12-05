'use client'

import React, { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import academyEnrollConfig from '@/src/config/academyEnrollFormConfig.json'
import { ArrowRightIcon } from '@/src/styles/icons/icons'

interface AcademyEnrollTriggerProps {
  buttonText: string
  eventTitle: string
  category: string
  coverImageUrl?: string
  eventDate: string
  startTime?: string
  duration: string
  modality: string
  priceLabel: string
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const VE_PHONE_REGEX = /^(4(12|14|16|24|26)|2\d{2})\d{7}$/
const RECAPTCHA_SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || ''

function formatVePhoneInput(raw: string): string {
  let digits = raw.replace(/\D/g, '')
  if (digits.startsWith('0')) digits = digits.slice(1)
  digits = digits.slice(0, 10)
  if (digits.length > 3) return `${digits.slice(0, 3)}-${digits.slice(3)}`
  return digits
}

function cleanModalityText(raw: string): string {
  return raw.replace(/^modalidad:\s*/i, '').trim()
}

function enrollmentHeading(category: string): string {
  const c = (category || 'Taller').trim().toLowerCase()
  if (c === 'charla') return 'Inscripción a la charla'
  return `Inscripción al ${c}`
}

function VenezuelaFlagIcon() {
  return (
    <svg className="h-6 w-6 shrink-0 rounded-full" viewBox="0 0 36 36" aria-hidden="true">
      <clipPath id="acad-ve-flag">
        <circle cx="18" cy="18" r="18" />
      </clipPath>
      <g clipPath="url(#acad-ve-flag)">
        <rect width="36" height="12" fill="#FFCC00" />
        <rect y="12" width="36" height="12" fill="#00247D" />
        <rect y="24" width="36" height="12" fill="#CF142B" />
        <g fill="#FFFFFF">
          <circle cx="11.5" cy="19.5" r="1" />
          <circle cx="13.5" cy="17.3" r="1" />
          <circle cx="16.2" cy="16.2" r="1" />
          <circle cx="19.8" cy="16.2" r="1" />
          <circle cx="22.5" cy="17.3" r="1" />
          <circle cx="24.5" cy="19.5" r="1" />
        </g>
      </g>
    </svg>
  )
}

async function getRecaptchaToken(): Promise<string> {
  if (!RECAPTCHA_SITE_KEY || typeof window === 'undefined') return ''
  if (!window.grecaptcha) {
    await new Promise<void>((resolve, reject) => {
      const existing = document.querySelector<HTMLScriptElement>('script[data-recaptcha-v3="true"]')
      if (existing) {
        existing.addEventListener('load', () => resolve(), { once: true })
        existing.addEventListener('error', () => reject(new Error('reCAPTCHA load error')), {
          once: true,
        })
        return
      }
      const script = document.createElement('script')
      script.src = `https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(RECAPTCHA_SITE_KEY)}`
      script.async = true
      script.defer = true
      script.dataset.recaptchaV3 = 'true'
      script.onload = () => resolve()
      script.onerror = () => reject(new Error('reCAPTCHA load error'))
      document.head.appendChild(script)
    })
  }

  return new Promise<string>((resolve) => {
    if (!window.grecaptcha) {
      resolve('')
      return
    }
    window.grecaptcha.ready(() => {
      window.grecaptcha
        ?.execute(RECAPTCHA_SITE_KEY, { action: 'academy_enroll' })
        .then(resolve)
        .catch(() => resolve(''))
    })
  })
}

export function AcademyEnrollTrigger({
  buttonText,
  eventTitle,
  category,
  coverImageUrl,
  eventDate,
  startTime = '4:00 p. m. (GMT -4)',
  duration,
  modality,
  priceLabel,
}: AcademyEnrollTriggerProps) {
  const { fields, consent, confirmationModal } = academyEnrollConfig

  const [step, setStep] = useState<'closed' | 'form' | 'confirmed'>('closed')
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [clientType, setClientType] = useState('')
  const [company, setCompany] = useState('')
  const [acceptedCommunications, setAcceptedCommunications] = useState(false)
  const [website, setWebsite] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  const displayModality = cleanModalityText(modality)

  useEffect(() => {
    if (step === 'closed') return
    const original = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setStep('closed')
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = original
      window.removeEventListener('keydown', onKey)
    }
  }, [step])

  const resetAndClose = () => {
    setStep('closed')
    setErrorMsg('')
    if (step === 'confirmed') {
      setFullName('')
      setEmail('')
      setPhone('')
      setClientType('')
      setCompany('')
      setAcceptedCommunications(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMsg('')

    if (fullName.trim().length < 2) {
      setErrorMsg('Por favor ingresa tu nombre y apellido.')
      return
    }
    if (!EMAIL_REGEX.test(email.trim())) {
      setErrorMsg('Por favor ingresa un correo electrónico válido.')
      return
    }
    const cleanDigits = phone.replace(/\D/g, '')
    if (!VE_PHONE_REGEX.test(cleanDigits)) {
      setErrorMsg('Ingresa un número venezolano válido de 10 dígitos (ej. 414-7139350).')
      return
    }
    if (!clientType) {
      setErrorMsg('Por favor selecciona el tipo de cliente.')
      return
    }

    const formattedPhone = `+58 ${cleanDigits.slice(0, 3)}-${cleanDigits.slice(3)}`
    setSubmitting(true)
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 15000)

    try {
      const recaptchaToken = await getRecaptchaToken()

      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          submissionType: 'academy',
          fullName: fullName.trim(),
          email: email.trim(),
          phone: formattedPhone,
          countryCode: 'VE',
          profileType: clientType,
          company: company.trim(),
          eventTitle,
          acceptedCommunications,
          subject: `Inscripción Academia: ${eventTitle}`,
          recaptchaToken,
          website,
        }),
      })

      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string }
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || 'No pudimos completar tu inscripción. Intenta nuevamente.')
        return
      }

      setStep('confirmed')
    } catch {
      setErrorMsg('La solicitud tardó demasiado o hubo un error de conexión. Intenta nuevamente.')
    } finally {
      clearTimeout(timeoutId)
      setSubmitting(false)
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setStep('form')}
        className="inline-flex h-[48px] min-w-[235px] cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#02F4FF] px-8 text-[16px] font-semibold text-[#061D54] shadow-md transition hover:brightness-105"
      >
        <span>{buttonText}</span>
        <ArrowRightIcon className="h-5 w-5 shrink-0" />
      </button>

      {step === 'form' &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="academy-enroll-title"
            className="fixed inset-0 z-[120] flex items-center justify-center bg-black/60 p-3 backdrop-blur-[2px] sm:p-4"
            onClick={(e) => {
              if (e.target === e.currentTarget) resetAndClose()
            }}
          >
          <div className="relative max-h-[92vh] w-full max-w-[calc(100vw-24px)] overflow-x-hidden overflow-y-auto rounded-[24px] border-2 border-[#02F4FF] bg-white px-4 py-6 shadow-2xl sm:max-w-[922px] sm:rounded-[36px] sm:px-10 sm:py-9">
            <button
              type="button"
              onClick={resetAndClose}
              aria-label="Cerrar modal de inscripción"
              className="absolute top-5 right-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#141414] transition hover:bg-gray-100 sm:top-6 sm:right-6"
            >
              <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-start lg:gap-10">
              {/* Columna Izquierda: Datos dinámicos del Backoffice */}
              <div>
                <h2
                  id="academy-enroll-title"
                  className="text-[28px] font-bold leading-tight text-[#00204B] sm:text-[32px]"
                >
                  {enrollmentHeading(category)}
                </h2>
                <div className="mt-1.5 h-[5px] w-[42px] rounded-full bg-[#02F4FF]" />

                <h3 className="mt-3.5 text-[16.5px] font-bold leading-snug text-[#00204B]">
                  {eventTitle}
                </h3>

                {coverImageUrl && (
                  <div className="mt-4 overflow-hidden rounded-[20px] bg-[#061D54]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={coverImageUrl}
                      alt={eventTitle}
                      className="h-[155px] w-full object-cover"
                    />
                  </div>
                )}

                {/* 4 ítems con círculos cian: Fecha, Inicio, Modalidad, Costo */}
                <ul className="mt-5 space-y-3.5 text-[15px] font-medium text-[#141414]">
                  <li className="flex items-center gap-3.5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#02F4FF] text-[#00204B]">
                      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="4" width="18" height="18" rx="2" />
                        <line x1="16" y1="2" x2="16" y2="6" />
                        <line x1="8" y1="2" x2="8" y2="6" />
                        <line x1="3" y1="10" x2="21" y2="10" />
                      </svg>
                    </span>
                    <span>{eventDate}</span>
                  </li>

                  <li className="flex items-center gap-3.5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#02F4FF] text-[#00204B]">
                      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="9" />
                        <polyline points="12 7 12 12 15.5 14" />
                      </svg>
                    </span>
                    <span>{startTime}</span>
                  </li>

                  <li className="flex items-center gap-3.5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#02F4FF] text-[#00204B]">
                      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="4" width="18" height="12" rx="2" />
                        <line x1="2" y1="20" x2="22" y2="20" />
                      </svg>
                    </span>
                    <span>{displayModality}</span>
                  </li>

                  <li className="flex items-center gap-3.5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#02F4FF] text-[#00204B]">
                      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
                        <line x1="7" y1="7" x2="7.01" y2="7" />
                      </svg>
                    </span>
                    <span>{priceLabel}</span>
                  </li>
                </ul>
              </div>

              {/* Columna Derecha: Formulario desde academyEnrollFormConfig.json */}
              <form onSubmit={handleSubmit} noValidate className="lg:pr-4">
                <input
                  type="text"
                  name="website"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />

                <p className="pr-8 text-[14px] leading-[1.5] text-[#141414]">
                  {academyEnrollConfig.introText}
                </p>

                <div className="mt-5 space-y-4">
                  {/* Nombre y apellido */}
                  <div>
                    <label htmlFor="acad-fullname" className="block text-[14px] font-bold text-[#00204B]">
                      {fields.fullName.label}
                    </label>
                    <input
                      id="acad-fullname"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={fields.fullName.placeholder}
                      required={fields.fullName.required}
                      className="mt-1.5 h-[48px] w-full rounded-[12px] border border-[#9CA3AF] bg-white px-4 text-[14px] text-[#141414] outline-none placeholder:text-[#6B7280] focus:border-[#02F4FF] focus:ring-2 focus:ring-[#02F4FF]/30"
                    />
                  </div>

                  {/* Correo + Teléfono */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="acad-email" className="block text-[14px] font-bold text-[#00204B]">
                        {fields.email.label}
                      </label>
                      <input
                        id="acad-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={fields.email.placeholder}
                        required={fields.email.required}
                        className="mt-1.5 h-[48px] w-full rounded-[12px] border border-[#9CA3AF] bg-white px-4 text-[14px] text-[#141414] outline-none placeholder:text-[#6B7280] focus:border-[#02F4FF] focus:ring-2 focus:ring-[#02F4FF]/30"
                      />
                    </div>

                    <div>
                      <label htmlFor="acad-phone" className="block text-[14px] font-bold text-[#00204B]">
                        {fields.phone.label}
                      </label>
                      <div className="mt-1.5 flex h-[48px] w-full items-center gap-2 rounded-[12px] border border-[#9CA3AF] bg-white px-3 transition focus-within:border-[#02F4FF] focus-within:ring-2 focus-within:ring-[#02F4FF]/30">
                        <VenezuelaFlagIcon />
                        <span className="shrink-0 text-[13.5px] font-medium text-[#141414]">+58</span>
                        <input
                          id="acad-phone"
                          type="tel"
                          inputMode="numeric"
                          maxLength={11}
                          value={phone}
                          onChange={(e) => setPhone(formatVePhoneInput(e.target.value))}
                          placeholder="414-0000000"
                          required={fields.phone.required}
                          className="h-full min-w-0 flex-1 bg-transparent text-[14px] text-[#141414] outline-none placeholder:text-[#6B7280]"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Tipo de cliente */}
                  <div>
                    <label htmlFor="acad-client-type" className="block text-[14px] font-bold text-[#00204B]">
                      {fields.clientType.label}
                    </label>
                    <div className="relative mt-1.5">
                      <select
                        id="acad-client-type"
                        value={clientType}
                        onChange={(e) => setClientType(e.target.value)}
                        required={fields.clientType.required}
                        className={`h-[48px] w-full appearance-none rounded-[12px] border border-[#9CA3AF] bg-white pr-10 pl-4 text-[14px] outline-none transition focus:border-[#02F4FF] focus:ring-2 focus:ring-[#02F4FF]/30 ${
                          clientType ? 'text-[#141414]' : 'text-[#6B7280]'
                        }`}
                      >
                        <option value="" disabled>
                          {fields.clientType.placeholder}
                        </option>
                        {fields.clientType.options.map((opt) => (
                          <option key={opt} value={opt} className="text-[#141414]">
                            {opt}
                          </option>
                        ))}
                      </select>
                      <svg
                        className="pointer-events-none absolute top-1/2 right-3.5 h-5 w-5 -translate-y-1/2 text-[#141414]"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </div>
                  </div>

                  {/* Empresa u organización (opcional) */}
                  <div>
                    <label htmlFor="acad-company" className="block text-[14px] font-bold text-[#00204B]">
                      {fields.company.label}{' '}
                      <span className="font-normal text-[#4B5563]">
                        {fields.company.optionalLabel}
                      </span>
                    </label>
                    <input
                      id="acad-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder={fields.company.placeholder}
                      className="mt-1.5 h-[48px] w-full rounded-[12px] border border-[#9CA3AF] bg-white px-4 text-[14px] text-[#141414] outline-none placeholder:italic placeholder:text-[#6B7280] focus:border-[#02F4FF] focus:ring-2 focus:ring-[#02F4FF]/30"
                    />
                  </div>

                  {/* Checkbox comunicaciones */}
                  <label className="flex cursor-pointer items-start gap-2.5 pt-1 text-[13px] leading-[1.45] text-[#141414]">
                    <input
                      type="checkbox"
                      checked={acceptedCommunications}
                      onChange={(e) => setAcceptedCommunications(e.target.checked)}
                      className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded border-[#2D8CFF] accent-[#0D40BA]"
                    />
                    <span>{consent.label}</span>
                  </label>
                </div>

                {errorMsg && (
                  <p
                    role="alert"
                    className="mt-4 rounded-[12px] border border-red-200 bg-red-50 px-4 py-2 text-center text-[13.5px] font-medium text-red-700"
                  >
                    {errorMsg}
                  </p>
                )}

                <div className="mt-6 flex justify-center">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex h-[48px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#02F4FF] px-6 text-[15px] font-semibold text-[#061D54] shadow-md transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:min-w-[240px] sm:px-7 sm:text-[15.5px]"
                  >
                    <span>
                      {submitting
                        ? academyEnrollConfig.submittingButtonText
                        : academyEnrollConfig.submitButtonText}
                    </span>
                    {!submitting && <ArrowRightIcon className="h-5 w-5 shrink-0" />}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>,
          document.body,
        )}

      {/* Modal 2: ¡Inscripción confirmada! (Figma node 558:370) */}
      {step === 'confirmed' &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="academy-confirm-title"
            className="fixed inset-0 z-[120] flex items-center justify-center bg-black/60 p-4 backdrop-blur-[2px]"
            onClick={(e) => {
              if (e.target === e.currentTarget) resetAndClose()
            }}
          >
          <div className="w-full max-w-[603px] rounded-[36px] border border-[#02F4FF] bg-white px-6 py-8 text-center shadow-2xl sm:px-10 sm:py-9">
            {/* Círculo cian con check */}
            <div className="mx-auto flex h-[64px] w-[64px] items-center justify-center rounded-full bg-[#02F4FF]">
              <svg
                className="h-9 w-9 text-[#061D54]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>

            <div className="mt-4 inline-block text-left">
              <h2
                id="academy-confirm-title"
                className="text-[28px] font-bold leading-tight text-[#00204B] sm:text-[32px]"
              >
                {confirmationModal.title}
              </h2>
              <div className="mt-1 h-[5px] w-[40px] rounded-full bg-[#02F4FF]" />
            </div>

            <p className="mt-3 text-[14.5px] text-[#141414]">{confirmationModal.subtitle}</p>

            {/* Tarjeta resumen de la actividad */}
            <div className="mt-6 rounded-[20px] border border-[#02F4FF] bg-[#D2E6FF]/30 px-5 py-5 shadow-[0px_4px_6px_rgba(0,0,0,0.08)]">
              <h3 className="mx-auto max-w-[400px] text-[20px] font-bold leading-snug text-[#00204B] sm:text-[22px]">
                {eventTitle}
              </h3>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[13.5px] text-[#141414]">
                <span className="inline-flex items-center gap-1.5">
                  <svg className="h-4 w-4 shrink-0 text-[#00204B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="4" width="18" height="18" rx="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                  <span>{eventDate}</span>
                </span>

                <span className="inline-flex items-center gap-1.5">
                  <svg className="h-4 w-4 shrink-0 text-[#00204B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="9" />
                    <polyline points="12 7 12 12 15.5 14" />
                  </svg>
                  <span>{duration}</span>
                </span>

                <span className="inline-flex items-center gap-1.5">
                  <svg className="h-4 w-4 shrink-0 text-[#00204B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="4" width="18" height="12" rx="2" />
                    <line x1="2" y1="20" x2="22" y2="20" />
                  </svg>
                  <span>{displayModality}</span>
                </span>
              </div>
            </div>

            {/* Aviso de correo */}
            <div className="mx-auto mt-5 flex max-w-[460px] items-center gap-3.5 rounded-[20px] border border-[#02F4FF] bg-[#D2E6FF]/30 px-5 py-3.5 text-left shadow-[0px_4px_6px_rgba(0,0,0,0.08)]">
              <svg
                className="h-6 w-6 shrink-0 text-[#00204B]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              <p className="text-[13.5px] leading-[1.45] text-[#141414]">
                {confirmationModal.notice}
              </p>
            </div>

            <div className="mt-7 flex justify-center">
              <button
                type="button"
                onClick={resetAndClose}
                className="inline-flex h-[48px] min-w-[136px] cursor-pointer items-center justify-center rounded-full bg-[#02F4FF] px-7 text-[16px] font-semibold text-[#061D54] shadow-md transition hover:brightness-105"
              >
                {confirmationModal.buttonText}
              </button>
            </div>
          </div>
        </div>,
          document.body,
        )}
    </>
  )
}

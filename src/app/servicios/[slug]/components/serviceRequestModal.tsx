'use client'

import React, { useEffect, useState } from 'react'
import { ArrowRightIcon } from '@/src/styles/icons/icons'

interface ServiceOption {
  slug: string
  title: string
}

interface ServiceRequestTriggerProps {
  buttonText: string
  defaultServiceTitle: string
  availableServices: ServiceOption[]
}

declare global {
  interface Window {
    grecaptcha?: {
      ready: (cb: () => void) => void
      execute: (siteKey: string, options: { action: string }) => Promise<string>
    }
  }
}

const RECAPTCHA_SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || ''

const CLIENT_TYPES = ['Persona natural', 'Empresa', 'Profesional']
const VE_PHONE_REGEX = /^(4(12|14|16|24|26)|2\d{2})\d{7}$/

function formatVePhoneInput(raw: string): string {
  // Solo dígitos; si el usuario escribe un 0 inicial (ej. 0414...), se quita automáticamente porque +58 ya está puesto
  let digits = raw.replace(/\D/g, '')
  if (digits.startsWith('0')) {
    digits = digits.slice(1)
  }
  digits = digits.slice(0, 10)
  if (digits.length > 3) {
    return `${digits.slice(0, 3)}-${digits.slice(3)}`
  }
  return digits
}

function VenezuelaFlagIcon() {
  return (
    <svg className="h-6 w-6 shrink-0 rounded-full" viewBox="0 0 36 36" aria-hidden="true">
      <clipPath id="ve-flag-circle">
        <circle cx="18" cy="18" r="18" />
      </clipPath>
      <g clipPath="url(#ve-flag-circle)">
        <rect x="0" y="0" width="36" height="12" fill="#FFCC00" />
        <rect x="0" y="12" width="36" height="12" fill="#00247D" />
        <rect x="0" y="24" width="36" height="12" fill="#CF142B" />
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

function ChevronDownIcon() {
  return (
    <svg
      className="pointer-events-none h-5 w-5 text-[#141414]"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  )
}

async function getRecaptchaToken(): Promise<string> {
  if (!RECAPTCHA_SITE_KEY || typeof window === 'undefined') return ''

  // Cargar script de Google reCAPTCHA v3 bajo demanda solo si hay Site Key configurada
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
        ?.execute(RECAPTCHA_SITE_KEY, { action: 'service_request' })
        .then(resolve)
        .catch(() => resolve(''))
    })
  })
}

export function ServiceRequestTrigger({
  buttonText,
  defaultServiceTitle,
  availableServices,
}: ServiceRequestTriggerProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedService, setSelectedService] = useState(defaultServiceTitle)
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [clientType, setClientType] = useState('')
  const [website, setWebsite] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [submitted, setSubmitted] = useState(false)

  // Deduplicar títulos de servicios manteniendo el servicio actual siempre disponible
  const serviceOptions = React.useMemo(() => {
    const names = new Set<string>()
    if (defaultServiceTitle) names.add(defaultServiceTitle)
    for (const s of availableServices || []) {
      if (s.title) names.add(s.title)
    }
    return Array.from(names)
  }, [availableServices, defaultServiceTitle])

  useEffect(() => {
    if (!isOpen) return
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = originalOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen])

  const resetAndClose = () => {
    setIsOpen(false)
    setErrorMsg('')
    if (submitted) {
      setSubmitted(false)
      setFullName('')
      setEmail('')
      setPhone('')
      setClientType('')
      setSelectedService(defaultServiceTitle)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMsg('')

    if (!selectedService) {
      setErrorMsg('Por favor selecciona un servicio.')
      return
    }
    if (fullName.trim().length < 2) {
      setErrorMsg('Por favor ingresa tu nombre y apellido.')
      return
    }
    if (!email.trim()) {
      setErrorMsg('Por favor ingresa un correo electrónico válido.')
      return
    }
    const cleanPhoneDigits = phone.replace(/\D/g, '')
    if (!VE_PHONE_REGEX.test(cleanPhoneDigits)) {
      setErrorMsg('Ingresa un número venezolano válido de 10 dígitos (ej. 414-7139350).')
      return
    }
    const formattedPhone = `+58 ${cleanPhoneDigits.slice(0, 3)}-${cleanPhoneDigits.slice(3)}`
    if (!clientType) {
      setErrorMsg('Por favor selecciona el tipo de cliente.')
      return
    }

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
          submissionType: 'service',
          fullName: fullName.trim(),
          email: email.trim(),
          phone: formattedPhone,
          profileType: clientType,
          serviceName: selectedService,
          subject: `Solicitud de servicio: ${selectedService}`,
          message: `El cliente ${fullName.trim()} (${clientType}) solicita información sobre el servicio "${selectedService}". Teléfono de contacto: ${formattedPhone}.`,
          recaptchaToken,
          website,
        }),
      })

      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string }
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || 'No pudimos enviar tu solicitud. Intenta nuevamente.')
        return
      }

      setSubmitted(true)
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
        onClick={() => {
          setSelectedService(defaultServiceTitle)
          setIsOpen(true)
        }}
        className="inline-flex h-[46px] w-fit cursor-pointer items-center justify-center gap-2 rounded-full bg-[#02F4FF] px-5 text-[14px] font-semibold whitespace-nowrap text-[#061D54] shadow-lg transition hover:brightness-105 sm:h-[48px] sm:px-6 sm:text-[15px]"
      >
        <span>{buttonText}</span>
        <ArrowRightIcon className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" />
      </button>

      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-[2px]"
          onClick={(e) => {
            if (e.target === e.currentTarget) resetAndClose()
          }}
        >
          <div className="relative max-h-[92vh] w-full max-w-[747px] overflow-y-auto rounded-[28px] border-2 border-[#02F4FF] bg-white px-6 py-8 shadow-2xl sm:rounded-[34px] sm:px-12 sm:py-10">
            {/* Botón Cerrar */}
            <button
              type="button"
              onClick={resetAndClose}
              aria-label="Cerrar modal"
              className="absolute top-5 right-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#141414] transition hover:bg-gray-100 sm:top-7 sm:right-7"
            >
              <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            {submitted ? (
              <div className="py-10 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#02F4FF]/20 text-[#00204B]">
                  <svg className="h-9 w-9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h2 className="mt-5 text-[28px] font-bold text-[#00204B] sm:text-[32px]">
                  Solicitud enviada
                </h2>
                <p className="mx-auto mt-3 max-w-[460px] text-[16px] leading-[1.6] text-[#2D3748]">
                  Gracias, <strong>{fullName}</strong>. Recibimos tu solicitud para{' '}
                  <strong>{selectedService}</strong> y uno de nuestros especialistas te contactará a
                  la brevedad.
                </p>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="mt-8 inline-flex h-[48px] min-w-[200px] cursor-pointer items-center justify-center rounded-full bg-[#02F4FF] px-7 text-[15px] font-semibold text-[#061D54] shadow-md transition hover:brightness-105"
                >
                  Entendido
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                {/* Honeypot anti-bots oculto */}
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

                {/* Encabezado centrado */}
                <div className="text-center">
                  <div className="inline-block text-left">
                    <h2
                      id="service-modal-title"
                      className="text-[28px] font-bold leading-tight text-[#00204B] sm:text-[36px]"
                    >
                      Solicita un servicio
                    </h2>
                    <div className="mt-1 h-[5px] w-[42px] rounded-full bg-[#02F4FF]" />
                  </div>
                  <p className="mt-3 text-[14.5px] leading-[1.5] text-[#141414] sm:text-[15.5px]">
                    Completa el formulario y uno de nuestros especialistas te contactará a la
                    brevedad.
                  </p>
                </div>

                {/* Fila: Selecciona el servicio */}
                <div className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-center sm:gap-5">
                  <label
                    htmlFor="modal-service-select"
                    className="text-[15px] font-bold text-[#00204B]"
                  >
                    Selecciona el servicio
                  </label>
                  <div className="relative w-full sm:w-[270px]">
                    <select
                      id="modal-service-select"
                      value={selectedService}
                      onChange={(e) => setSelectedService(e.target.value)}
                      required
                      className="h-[52px] w-full appearance-none rounded-[12px] border border-[#9CA3AF] bg-white pr-10 pl-4 text-[14.5px] text-[#374151] outline-none transition focus:border-[#02F4FF] focus:ring-2 focus:ring-[#02F4FF]/30"
                    >
                      {serviceOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    <span className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2">
                      <ChevronDownIcon />
                    </span>
                  </div>
                </div>

                {/* Sección Tus datos */}
                <div className="mt-8">
                  <h3 className="text-[24px] font-bold leading-tight text-[#00204B] sm:text-[28px]">
                    Tus datos
                  </h3>
                  <div className="mt-1 h-[5px] w-[42px] rounded-full bg-[#02F4FF]" />

                  <div className="mt-6 grid gap-5 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-6">
                    {/* Nombre y apellido */}
                    <div>
                      <label
                        htmlFor="modal-fullname"
                        className="block text-[14.5px] font-bold text-[#00204B]"
                      >
                        Nombre y apellido
                      </label>
                      <input
                        id="modal-fullname"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Ingresa tu nombre y apellido..."
                        required
                        className="mt-2 h-[52px] w-full rounded-[12px] border border-[#9CA3AF] bg-white px-4 text-[14.5px] text-[#141414] outline-none placeholder:text-[#6B7280] focus:border-[#02F4FF] focus:ring-2 focus:ring-[#02F4FF]/30"
                      />
                    </div>

                    {/* Correo electrónico */}
                    <div>
                      <label
                        htmlFor="modal-email"
                        className="block text-[14.5px] font-bold text-[#00204B]"
                      >
                        Correo electrónico
                      </label>
                      <input
                        id="modal-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="tucorreo@ejemplo.com"
                        required
                        className="mt-2 h-[52px] w-full rounded-[12px] border border-[#9CA3AF] bg-white px-4 text-[14.5px] text-[#141414] outline-none placeholder:text-[#6B7280] focus:border-[#02F4FF] focus:ring-2 focus:ring-[#02F4FF]/30"
                      />
                    </div>

                    {/* Teléfono */}
                    <div>
                      <label
                        htmlFor="modal-phone"
                        className="block text-[14.5px] font-bold text-[#00204B]"
                      >
                        Teléfono
                      </label>
                      <div className="mt-2 flex h-[52px] w-full items-center gap-2.5 rounded-[12px] border border-[#9CA3AF] bg-white px-3.5 transition focus-within:border-[#02F4FF] focus-within:ring-2 focus-within:ring-[#02F4FF]/30">
                        <VenezuelaFlagIcon />
                        <span className="shrink-0 text-[14.5px] font-medium text-[#141414]">
                          +58
                        </span>
                        <input
                          id="modal-phone"
                          type="tel"
                          inputMode="numeric"
                          maxLength={11}
                          value={phone}
                          onChange={(e) => setPhone(formatVePhoneInput(e.target.value))}
                          placeholder="414-0000000"
                          required
                          className="h-full min-w-0 flex-1 bg-transparent text-[14.5px] text-[#141414] outline-none placeholder:text-[#6B7280]"
                        />
                      </div>
                    </div>

                    {/* Tipo de cliente */}
                    <div>
                      <label
                        htmlFor="modal-client-type"
                        className="block text-[14.5px] font-bold text-[#00204B]"
                      >
                        Tipo de cliente
                      </label>
                      <div className="relative mt-2">
                        <select
                          id="modal-client-type"
                          value={clientType}
                          onChange={(e) => setClientType(e.target.value)}
                          required
                          className={`h-[52px] w-full appearance-none rounded-[12px] border border-[#9CA3AF] bg-white pr-10 pl-4 text-[14.5px] outline-none transition focus:border-[#02F4FF] focus:ring-2 focus:ring-[#02F4FF]/30 ${
                            clientType ? 'text-[#141414]' : 'text-[#6B7280]'
                          }`}
                        >
                          <option value="" disabled>
                            Selecciona una opción
                          </option>
                          {CLIENT_TYPES.map((type) => (
                            <option key={type} value={type} className="text-[#141414]">
                              {type}
                            </option>
                          ))}
                        </select>
                        <span className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2">
                          <ChevronDownIcon />
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {errorMsg && (
                  <p
                    role="alert"
                    className="mt-5 rounded-[12px] border border-red-200 bg-red-50 px-4 py-2.5 text-center text-[13.5px] font-medium text-red-700"
                  >
                    {errorMsg}
                  </p>
                )}

                {/* Botón Enviar solicitud */}
                <div className="mt-8 flex justify-center">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex h-[50px] min-w-[235px] cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#02F4FF] px-8 text-[16px] font-semibold text-[#061D54] shadow-md transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <span>{submitting ? 'Enviando...' : 'Enviar solicitud'}</span>
                    {!submitting && <ArrowRightIcon className="h-5 w-5 shrink-0" />}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  )
}

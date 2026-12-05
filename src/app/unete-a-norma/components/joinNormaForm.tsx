'use client'

import React, { useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import joinFormConfig from '@/src/config/joinFormConfig.json'
import { ArrowRightIcon } from '@/src/styles/icons/icons'

type CountryRule = (typeof joinFormConfig.countries)[number]

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const RECAPTCHA_SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || ''

function CountryFlag({ code }: { code: string }) {
  const id = `flag-clip-${code}`
  switch (code) {
    case 'VE':
      return (
        <svg className="h-6 w-6 shrink-0 rounded-full" viewBox="0 0 36 36" aria-hidden="true">
          <clipPath id={id}><circle cx="18" cy="18" r="18" /></clipPath>
          <g clipPath={`url(#${id})`}>
            <rect width="36" height="12" fill="#FFCC00" />
            <rect y="12" width="36" height="12" fill="#00247D" />
            <rect y="24" width="36" height="12" fill="#CF142B" />
            <g fill="#FFF">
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
    case 'CO':
      return (
        <svg className="h-6 w-6 shrink-0 rounded-full" viewBox="0 0 36 36" aria-hidden="true">
          <clipPath id={id}><circle cx="18" cy="18" r="18" /></clipPath>
          <g clipPath={`url(#${id})`}>
            <rect width="36" height="18" fill="#FCD116" />
            <rect y="18" width="36" height="9" fill="#003893" />
            <rect y="27" width="36" height="9" fill="#CE1126" />
          </g>
        </svg>
      )
    case 'US':
      return (
        <svg className="h-6 w-6 shrink-0 rounded-full" viewBox="0 0 36 36" aria-hidden="true">
          <clipPath id={id}><circle cx="18" cy="18" r="18" /></clipPath>
          <g clipPath={`url(#${id})`}>
            <rect width="36" height="36" fill="#B22234" />
            <rect y="5" width="36" height="4" fill="#FFF" />
            <rect y="13" width="36" height="4" fill="#FFF" />
            <rect y="21" width="36" height="4" fill="#FFF" />
            <rect y="29" width="36" height="4" fill="#FFF" />
            <rect width="17" height="19" fill="#3C3B6E" />
          </g>
        </svg>
      )
    case 'ES':
      return (
        <svg className="h-6 w-6 shrink-0 rounded-full" viewBox="0 0 36 36" aria-hidden="true">
          <clipPath id={id}><circle cx="18" cy="18" r="18" /></clipPath>
          <g clipPath={`url(#${id})`}>
            <rect width="36" height="9" fill="#AA151B" />
            <rect y="9" width="36" height="18" fill="#F1BF00" />
            <rect y="27" width="36" height="9" fill="#AA151B" />
          </g>
        </svg>
      )
    case 'MX':
      return (
        <svg className="h-6 w-6 shrink-0 rounded-full" viewBox="0 0 36 36" aria-hidden="true">
          <clipPath id={id}><circle cx="18" cy="18" r="18" /></clipPath>
          <g clipPath={`url(#${id})`}>
            <rect width="12" height="36" fill="#006847" />
            <rect x="12" width="12" height="36" fill="#FFF" />
            <rect x="24" width="12" height="36" fill="#CE1126" />
            <circle cx="18" cy="18" r="3.2" fill="#8B5E3C" />
          </g>
        </svg>
      )
    case 'CL':
      return (
        <svg className="h-6 w-6 shrink-0 rounded-full" viewBox="0 0 36 36" aria-hidden="true">
          <clipPath id={id}><circle cx="18" cy="18" r="18" /></clipPath>
          <g clipPath={`url(#${id})`}>
            <rect width="36" height="18" fill="#FFF" />
            <rect y="18" width="36" height="18" fill="#D52B1E" />
            <rect width="16" height="18" fill="#0039A6" />
          </g>
        </svg>
      )
    case 'AR':
      return (
        <svg className="h-6 w-6 shrink-0 rounded-full" viewBox="0 0 36 36" aria-hidden="true">
          <clipPath id={id}><circle cx="18" cy="18" r="18" /></clipPath>
          <g clipPath={`url(#${id})`}>
            <rect width="36" height="12" fill="#74ACDF" />
            <rect y="12" width="36" height="12" fill="#FFF" />
            <rect y="24" width="36" height="12" fill="#74ACDF" />
            <circle cx="18" cy="18" r="3" fill="#F6B40E" />
          </g>
        </svg>
      )
    case 'PE':
      return (
        <svg className="h-6 w-6 shrink-0 rounded-full" viewBox="0 0 36 36" aria-hidden="true">
          <clipPath id={id}><circle cx="18" cy="18" r="18" /></clipPath>
          <g clipPath={`url(#${id})`}>
            <rect width="12" height="36" fill="#D91023" />
            <rect x="12" width="12" height="36" fill="#FFF" />
            <rect x="24" width="12" height="36" fill="#D91023" />
          </g>
        </svg>
      )
    case 'EC':
      return (
        <svg className="h-6 w-6 shrink-0 rounded-full" viewBox="0 0 36 36" aria-hidden="true">
          <clipPath id={id}><circle cx="18" cy="18" r="18" /></clipPath>
          <g clipPath={`url(#${id})`}>
            <rect width="36" height="18" fill="#FFD100" />
            <rect y="18" width="36" height="9" fill="#0033A0" />
            <rect y="27" width="36" height="9" fill="#EF3340" />
          </g>
        </svg>
      )
    case 'PA':
      return (
        <svg className="h-6 w-6 shrink-0 rounded-full" viewBox="0 0 36 36" aria-hidden="true">
          <clipPath id={id}><circle cx="18" cy="18" r="18" /></clipPath>
          <g clipPath={`url(#${id})`}>
            <rect width="18" height="18" fill="#FFF" />
            <rect x="18" width="18" height="18" fill="#DA121A" />
            <rect y="18" width="18" height="18" fill="#072357" />
            <rect x="18" y="18" width="18" height="18" fill="#FFF" />
          </g>
        </svg>
      )
    default:
      return (
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#061D54] text-[10px] font-bold text-white">
          {code}
        </span>
      )
  }
}

function ChevronDownIcon({ className = 'h-5 w-5 text-[#141414]' }: { className?: string }) {
  return (
    <svg
      className={`pointer-events-none ${className}`}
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

function formatPhoneForCountry(raw: string, country: CountryRule): string {
  let digits = raw.replace(/\D/g, '')
  if (country.stripLeadingZero && digits.startsWith('0')) {
    digits = digits.slice(1)
  }
  digits = digits.slice(0, country.maxDigits)
  if (country.code === 'VE' && digits.length > 3) {
    return `${digits.slice(0, 3)}-${digits.slice(3)}`
  }
  return digits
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
        ?.execute(RECAPTCHA_SITE_KEY, { action: 'join_norma' })
        .then(resolve)
        .catch(() => resolve(''))
    })
  })
}

export function JoinNormaForm() {
  const { form, countries, confirmationModal } = joinFormConfig

  const defaultCountry = useMemo(
    () =>
      countries.find((c) => c.code === form.fields.phone.defaultCountryCode) || countries[0],
    [countries, form.fields.phone.defaultCountryCode],
  )

  const [country, setCountry] = useState<CountryRule>(defaultCountry)
  const [countryMenuOpen, setCountryMenuOpen] = useState(false)
  const countryDropdownRef = useRef<HTMLDivElement | null>(null)

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [registrationType, setRegistrationType] = useState('')
  const [mainInterest, setMainInterest] = useState('')
  const [howDidYouHear, setHowDidYouHear] = useState('')
  const [acceptedCommunications, setAcceptedCommunications] = useState(false)
  const [website, setWebsite] = useState('')

  const [submitting, setSubmitting] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [showSuccessModal, setShowSuccessModal] = useState(false)

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (countryDropdownRef.current && !countryDropdownRef.current.contains(e.target as Node)) {
        setCountryMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    if (!showSuccessModal) return
    const original = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowSuccessModal(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = original
      window.removeEventListener('keydown', onKey)
    }
  }, [showSuccessModal])

  const handleCountrySelect = (selected: CountryRule) => {
    setCountry(selected)
    setPhone((prev) => formatPhoneForCountry(prev, selected))
    setCountryMenuOpen(false)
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
    const countryRegex = new RegExp(country.pattern)
    if (!countryRegex.test(cleanDigits)) {
      setErrorMsg(
        `Ingresa un número de teléfono válido para ${country.name} (${country.minDigits} dígitos, ej. ${country.example}).`,
      )
      return
    }

    if (!registrationType) {
      setErrorMsg('Por favor selecciona tu tipo de registro.')
      return
    }
    if (!mainInterest) {
      setErrorMsg('Por favor selecciona tu interés principal.')
      return
    }

    const formattedPhone = `${country.dialCode} ${phone.trim()}`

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
          submissionType: 'registration',
          fullName: fullName.trim(),
          email: email.trim(),
          phone: formattedPhone,
          countryCode: country.code,
          profileType: registrationType,
          mainInterest,
          howDidYouHear,
          acceptedCommunications,
          subject: `Registro Únete a NORMA — ${fullName.trim()}`,
          recaptchaToken,
          website,
        }),
      })

      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string }
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || 'No pudimos completar tu registro. Intenta nuevamente.')
        return
      }

      setShowSuccessModal(true)
      setFullName('')
      setEmail('')
      setPhone('')
      setRegistrationType('')
      setMainInterest('')
      setHowDidYouHear('')
      setAcceptedCommunications(false)
    } catch {
      setErrorMsg('La solicitud tardó demasiado o hubo un error de conexión. Intenta nuevamente.')
    } finally {
      clearTimeout(timeoutId)
      setSubmitting(false)
    }
  }

  return (
    <>
      <div className="w-full overflow-hidden rounded-[24px] border-2 border-[#02F4FF] bg-white px-4 py-6 shadow-[0px_12px_40px_rgba(0,16,56,0.35)] sm:rounded-[36px] sm:px-10 sm:py-10 lg:px-12">
        <form onSubmit={handleSubmit} noValidate>
          {/* Honeypot anti-bots */}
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

          {/* Título del formulario */}
          <div className="text-center">
            <div className="inline-block text-left">
              <h2 className="text-[26px] font-bold leading-tight text-[#00204B] sm:text-[32px]">
                {form.title}
              </h2>
              <div className="mt-1 h-[4px] w-[42px] rounded-full bg-[#02F4FF]" />
            </div>
            <p className="mt-2.5 text-[14px] text-[#141414] sm:text-[15px]">{form.subtitle}</p>
          </div>

          {/* Sección Tus datos */}
          <div className="mt-7">
            <h3 className="text-[22px] font-bold leading-tight text-[#00204B] sm:text-[26px]">
              {form.sectionTitle}
            </h3>
            <div className="mt-1 h-[4px] w-[42px] rounded-full bg-[#02F4FF]" />

            <div className="mt-5 grid min-w-0 gap-4 sm:grid-cols-2 sm:gap-x-7 sm:gap-y-5">
              {/* Nombre y apellido */}
              <div>
                <label
                  htmlFor="join-fullname"
                  className="block text-[14px] font-bold text-[#00204B]"
                >
                  {form.fields.fullName.label}
                </label>
                <input
                  id="join-fullname"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder={form.fields.fullName.placeholder}
                  required={form.fields.fullName.required}
                  className="mt-2 h-[50px] w-full rounded-[12px] border border-[#9CA3AF] bg-white px-4 text-[14px] text-[#141414] outline-none placeholder:text-[#6B7280] focus:border-[#02F4FF] focus:ring-2 focus:ring-[#02F4FF]/30"
                />
              </div>

              {/* Correo electrónico */}
              <div>
                <label htmlFor="join-email" className="block text-[14px] font-bold text-[#00204B]">
                  {form.fields.email.label}
                </label>
                <input
                  id="join-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={form.fields.email.placeholder}
                  required={form.fields.email.required}
                  className="mt-2 h-[50px] w-full rounded-[12px] border border-[#9CA3AF] bg-white px-4 text-[14px] text-[#141414] outline-none placeholder:text-[#6B7280] focus:border-[#02F4FF] focus:ring-2 focus:ring-[#02F4FF]/30"
                />
              </div>

              {/* Teléfono con selector de país */}
              <div>
                <label htmlFor="join-phone" className="block text-[14px] font-bold text-[#00204B]">
                  {form.fields.phone.label}
                </label>
                <div
                  ref={countryDropdownRef}
                  className="relative mt-2 flex h-[50px] w-full items-center rounded-[12px] border border-[#9CA3AF] bg-white transition focus-within:border-[#02F4FF] focus-within:ring-2 focus-within:ring-[#02F4FF]/30"
                >
                  <button
                    type="button"
                    onClick={() => setCountryMenuOpen((o) => !o)}
                    aria-label={`País seleccionado: ${country.name} (${country.dialCode})`}
                    className="flex h-full shrink-0 cursor-pointer items-center gap-1.5 rounded-l-[12px] px-3 transition hover:bg-gray-50"
                  >
                    <CountryFlag code={country.code} />
                    <span className="text-[13.5px] font-medium text-[#141414]">
                      {country.dialCode}
                    </span>
                    <ChevronDownIcon className="h-4 w-4 text-[#141414]" />
                  </button>

                  <input
                    id="join-phone"
                    type="tel"
                    inputMode="numeric"
                    value={phone}
                    onChange={(e) => setPhone(formatPhoneForCountry(e.target.value, country))}
                    placeholder={country.placeholder}
                    required={form.fields.phone.required}
                    className="h-full min-w-0 flex-1 rounded-r-[12px] bg-transparent pr-3.5 pl-1.5 text-[14px] text-[#141414] outline-none placeholder:text-[#6B7280]"
                  />

                  {countryMenuOpen && (
                    <ul
                      role="listbox"
                      className="absolute top-[54px] left-0 z-30 max-h-[240px] w-[240px] max-w-[calc(100vw-48px)] overflow-y-auto rounded-[14px] border border-[#02F4FF] bg-white py-1.5 shadow-xl"
                    >
                      {countries.map((c) => (
                        <li key={c.code}>
                          <button
                            type="button"
                            onClick={() => handleCountrySelect(c)}
                            className={`flex w-full cursor-pointer items-center gap-2.5 px-3.5 py-2 text-left text-[13.5px] transition hover:bg-[#EBFBFF] ${
                              c.code === country.code
                                ? 'bg-[#EBFBFF] font-semibold text-[#00204B]'
                                : 'text-[#141414]'
                            }`}
                          >
                            <CountryFlag code={c.code} />
                            <span className="flex-1 truncate">{c.name}</span>
                            <span className="text-[12.5px] text-[#6B7280]">{c.dialCode}</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              {/* Tipo de registro */}
              <div>
                <label
                  htmlFor="join-reg-type"
                  className="block text-[14px] font-bold text-[#00204B]"
                >
                  {form.fields.registrationType.label}
                </label>
                <div className="relative mt-2">
                  <select
                    id="join-reg-type"
                    value={registrationType}
                    onChange={(e) => setRegistrationType(e.target.value)}
                    required={form.fields.registrationType.required}
                    className={`h-[50px] w-full appearance-none rounded-[12px] border border-[#9CA3AF] bg-white pr-10 pl-4 text-[14px] outline-none transition focus:border-[#02F4FF] focus:ring-2 focus:ring-[#02F4FF]/30 ${
                      registrationType ? 'text-[#141414]' : 'text-[#6B7280]'
                    }`}
                  >
                    <option value="" disabled>
                      {form.fields.registrationType.placeholder}
                    </option>
                    {form.fields.registrationType.options.map((opt) => (
                      <option key={opt} value={opt} className="text-[#141414]">
                        {opt}
                      </option>
                    ))}
                  </select>
                  <span className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2">
                    <ChevronDownIcon />
                  </span>
                </div>
              </div>
            </div>

            {/* Interés principal (ancho completo) */}
            <div className="mt-5">
              <label
                htmlFor="join-interest"
                className="block text-[14px] font-bold text-[#00204B]"
              >
                {form.fields.mainInterest.label}
              </label>
              <div className="relative mt-2">
                <select
                  id="join-interest"
                  value={mainInterest}
                  onChange={(e) => setMainInterest(e.target.value)}
                  required={form.fields.mainInterest.required}
                  className={`h-[50px] w-full appearance-none rounded-[12px] border border-[#9CA3AF] bg-white pr-10 pl-4 text-[14px] outline-none transition focus:border-[#02F4FF] focus:ring-2 focus:ring-[#02F4FF]/30 ${
                    mainInterest ? 'text-[#141414]' : 'text-[#6B7280]'
                  }`}
                >
                  <option value="" disabled>
                    {form.fields.mainInterest.placeholder}
                  </option>
                  {form.fields.mainInterest.options.map((opt) => (
                    <option key={opt} value={opt} className="text-[#141414]">
                      {opt}
                    </option>
                  ))}
                </select>
                <span className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2">
                  <ChevronDownIcon />
                </span>
              </div>
            </div>

            {/* ¿Cómo te enteraste de NORMA? (opcional) */}
            <div className="mt-5">
              <label htmlFor="join-source" className="block text-[14px] font-bold text-[#00204B]">
                {form.fields.howDidYouHear.label}{' '}
                <span className="font-semibold italic text-[#00204B]">
                  {form.fields.howDidYouHear.optionalLabel}
                </span>
              </label>
              <div className="relative mt-2">
                <select
                  id="join-source"
                  value={howDidYouHear}
                  onChange={(e) => setHowDidYouHear(e.target.value)}
                  className={`h-[50px] w-full appearance-none rounded-[12px] border border-[#9CA3AF] bg-white pr-10 pl-4 text-[14px] outline-none transition focus:border-[#02F4FF] focus:ring-2 focus:ring-[#02F4FF]/30 ${
                    howDidYouHear ? 'text-[#141414]' : 'italic text-[#6B7280]'
                  }`}
                >
                  <option value="">{form.fields.howDidYouHear.placeholder}</option>
                  {form.fields.howDidYouHear.options.map((opt) => (
                    <option key={opt} value={opt} className="not-italic text-[#141414]">
                      {opt}
                    </option>
                  ))}
                </select>
                <span className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2">
                  <ChevronDownIcon />
                </span>
              </div>
            </div>

            {/* Consentimiento y términos */}
            <div className="mt-6 flex flex-col items-center gap-3 text-center">
              <label className="flex max-w-[440px] cursor-pointer items-start gap-2.5 text-left text-[13px] leading-[1.45] text-[#141414]">
                <input
                  type="checkbox"
                  checked={acceptedCommunications}
                  onChange={(e) => setAcceptedCommunications(e.target.checked)}
                  className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded border-[#2D8CFF] accent-[#0D40BA]"
                />
                <span>{form.consent.label}</span>
              </label>

              <p className="text-[12.5px] text-[#374151]">
                {form.consent.termsPrefix}{' '}
                <Link
                  href={form.consent.termsLinkUrl}
                  className="text-[#006AE8] underline hover:text-[#00204B]"
                >
                  {form.consent.termsLinkText}
                </Link>{' '}
                {form.consent.privacyConnector}{' '}
                <Link
                  href={form.consent.privacyLinkUrl}
                  className="text-[#006AE8] underline hover:text-[#00204B]"
                >
                  {form.consent.privacyLinkText}
                </Link>
              </p>
            </div>

            {errorMsg && (
              <p
                role="alert"
                className="mt-4 rounded-[12px] border border-red-200 bg-red-50 px-4 py-2.5 text-center text-[13.5px] font-medium text-red-700"
              >
                {errorMsg}
              </p>
            )}

            {/* Botón Registrarme en NORMA */}
            <div className="mt-6 flex justify-center">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex h-[48px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#02F4FF] px-6 text-[15px] font-semibold text-[#061D54] shadow-md transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:min-w-[245px] sm:px-8 sm:text-[15.5px]"
              >
                <span>{submitting ? form.submittingButtonText : form.submitButtonText}</span>
                {!submitting && <ArrowRightIcon className="h-5 w-5 shrink-0" />}
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Modal de Confirmación (Figma node 562:742) */}
      {showSuccessModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="join-success-title"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-[2px]"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowSuccessModal(false)
          }}
        >
          <div className="w-full max-w-[492px] rounded-[36px] border border-[#02F4FF] bg-white px-7 py-9 text-center shadow-2xl sm:px-10 sm:py-10">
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
                id="join-success-title"
                className="text-[28px] font-bold leading-tight text-[#00204B] sm:text-[32px]"
              >
                {confirmationModal.title}
              </h2>
              <div className="mt-1 h-[5px] w-[40px] rounded-full bg-[#02F4FF]" />
            </div>

            <p className="mt-3 text-[14.5px] text-[#141414]">{confirmationModal.subtitle}</p>

            {/* Recuadro de aviso con ícono de correo */}
            <div className="mt-6 flex items-center gap-3.5 rounded-[20px] border border-[#02F4FF] bg-[#D2E6FF]/30 px-5 py-3.5 text-left shadow-[0px_4px_6px_rgba(0,0,0,0.08)]">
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
                onClick={() => setShowSuccessModal(false)}
                className="inline-flex h-[48px] min-w-[136px] cursor-pointer items-center justify-center rounded-full bg-[#02F4FF] px-7 text-[16px] font-semibold text-[#061D54] shadow-md transition hover:brightness-105"
              >
                {confirmationModal.buttonText}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

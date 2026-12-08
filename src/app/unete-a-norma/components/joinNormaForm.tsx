'use client'

import React, { useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import joinFormConfig from '@/src/config/joinFormConfig.json'
import { ArrowRightIcon } from '@/src/styles/icons/icons'
import { PhoneCountryInput } from '@/src/components/shared/phoneCountrySelect'
import {
  getCountryByCode,
  validatePhoneForCountry,
  type CountryOption,
} from '@/src/lib/phoneCountries'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const RECAPTCHA_SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || ''

function MultiSelectField({
  id,
  label,
  placeholder,
  options,
  selected,
  onToggle,
}: {
  id: string
  label: string
  placeholder: string
  options: string[]
  selected: string[]
  onToggle: (value: string) => void
}) {
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', handleOutside)
    document.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('mousedown', handleOutside)
      document.removeEventListener('keydown', handleKey)
    }
  }, [])

  return (
    <div ref={containerRef} className="relative min-w-0 w-full">
      <label htmlFor={id} className="block text-[14px] font-bold text-[#00204B]">
        {label}
      </label>

      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={`mt-2 flex min-h-[50px] w-full min-w-0 cursor-pointer items-center justify-between gap-2 rounded-[12px] border bg-white py-2 pr-3.5 pl-3.5 text-left text-[14px] outline-none transition ${
          open
            ? 'border-[#02F4FF] ring-2 ring-[#02F4FF]/30'
            : 'border-[#9CA3AF] focus:border-[#02F4FF] focus:ring-2 focus:ring-[#02F4FF]/30'
        }`}
      >
        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-1.5">
          {selected.length === 0 ? (
            <span className="max-w-full truncate text-[#6B7280]">{placeholder}</span>
          ) : (
            selected.map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-1 rounded-full border border-[#02F4FF] bg-[#EBFBFF] px-2.5 py-0.5 text-[12.5px] font-medium text-[#00204B]"
              >
                <span className="truncate">{item}</span>
                <span
                  role="button"
                  tabIndex={0}
                  aria-label={`Quitar ${item}`}
                  onClick={(e) => {
                    e.stopPropagation()
                    onToggle(item)
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      e.stopPropagation()
                      onToggle(item)
                    }
                  }}
                  className="ml-0.5 inline-flex h-4 w-4 items-center justify-center rounded-full text-[#00204B]/70 hover:bg-[#02F4FF]/40 hover:text-[#00204B]"
                >
                  ×
                </span>
              </span>
            ))
          )}
        </div>
        <ChevronDownIcon
          className={`h-5 w-5 shrink-0 text-[#141414] transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-multiselectable="true"
          className="absolute top-[calc(100%+6px)] left-0 z-30 max-h-[240px] w-full overflow-y-auto rounded-[14px] border border-[#02F4FF] bg-white py-1.5 shadow-xl"
        >
          {options.map((opt) => {
            const checked = selected.includes(opt)
            return (
              <li key={opt}>
                <button
                  type="button"
                  role="option"
                  aria-selected={checked}
                  onClick={() => onToggle(opt)}
                  className={`flex w-full cursor-pointer items-center gap-3 px-4 py-2.5 text-left text-[14px] transition hover:bg-[#EBFBFF] ${
                    checked ? 'bg-[#EBFBFF]/80 font-semibold text-[#00204B]' : 'text-[#141414]'
                  }`}
                >
                  <span
                    className={`flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded border transition ${
                      checked
                        ? 'border-[#0D40BA] bg-[#0D40BA] text-white'
                        : 'border-[#9CA3AF] bg-white'
                    }`}
                  >
                    {checked && (
                      <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    )}
                  </span>
                  <span className="flex-1">{opt}</span>
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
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
  const { form, confirmationModal } = joinFormConfig

  const defaultCountry = useMemo(
    () => getCountryByCode(form.fields.phone.defaultCountryCode),
    [form.fields.phone.defaultCountryCode],
  )

  const [country, setCountry] = useState<CountryOption>(defaultCountry)

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [registrationTypes, setRegistrationTypes] = useState<string[]>([])
  const [mainInterests, setMainInterests] = useState<string[]>([])
  const [howDidYouHear, setHowDidYouHear] = useState('')
  const [acceptedCommunications, setAcceptedCommunications] = useState(false)
  const [website, setWebsite] = useState('')

  const [submitting, setSubmitting] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [showSuccessModal, setShowSuccessModal] = useState(false)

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

    const phoneCheck = validatePhoneForCountry(phone, country.code)
    if (!phoneCheck.valid) {
      setErrorMsg(phoneCheck.error || 'Ingresa un número de teléfono válido.')
      return
    }

    if (registrationTypes.length === 0) {
      setErrorMsg('Por favor selecciona al menos un tipo de registro.')
      return
    }
    if (mainInterests.length === 0) {
      setErrorMsg('Por favor selecciona al menos un interés principal.')
      return
    }

    const formattedPhone = phoneCheck.e164
    const registrationTypeValue = registrationTypes.join(', ')
    const mainInterestValue = mainInterests.join(', ')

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
          profileType: registrationTypeValue,
          mainInterest: mainInterestValue,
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
      setRegistrationTypes([])
      setMainInterests([])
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
      <div className="w-full max-w-full min-w-0 overflow-hidden rounded-[24px] border-2 border-[#02F4FF] bg-white px-4 py-6 shadow-[0px_12px_40px_rgba(0,16,56,0.35)] sm:rounded-[36px] sm:px-10 sm:py-10 lg:px-12">
        <form onSubmit={handleSubmit} noValidate className="min-w-0 max-w-full">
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
          <div className="mt-7 min-w-0 max-w-full">
            <h3 className="text-[22px] font-bold leading-tight text-[#00204B] sm:text-[26px]">
              {form.sectionTitle}
            </h3>
            <div className="mt-1 h-[4px] w-[42px] rounded-full bg-[#02F4FF]" />

            <div className="mt-5 grid min-w-0 max-w-full grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-x-7 sm:gap-y-5">
              {/* Nombre y apellido */}
              <div className="min-w-0">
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
                  className="mt-2 h-[50px] w-full min-w-0 rounded-[12px] border border-[#9CA3AF] bg-white px-4 text-[14px] text-[#141414] outline-none placeholder:text-[#6B7280] focus:border-[#02F4FF] focus:ring-2 focus:ring-[#02F4FF]/30"
                />
              </div>

              {/* Correo electrónico */}
              <div className="min-w-0">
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
                  className="mt-2 h-[50px] w-full min-w-0 rounded-[12px] border border-[#9CA3AF] bg-white px-4 text-[14px] text-[#141414] outline-none placeholder:text-[#6B7280] focus:border-[#02F4FF] focus:ring-2 focus:ring-[#02F4FF]/30"
                />
              </div>

              {/* Teléfono con selector de todos los países */}
              <PhoneCountryInput
                id="join-phone"
                label={form.fields.phone.label}
                country={country}
                phone={phone}
                onCountryChange={setCountry}
                onPhoneChange={setPhone}
                required={form.fields.phone.required}
                heightClass="h-[50px]"
              />

              {/* Tipo de registro (selección múltiple) */}
              <MultiSelectField
                id="join-reg-type"
                label={form.fields.registrationType.label}
                placeholder={form.fields.registrationType.placeholder}
                options={form.fields.registrationType.options}
                selected={registrationTypes}
                onToggle={(val) =>
                  setRegistrationTypes((prev) =>
                    prev.includes(val) ? prev.filter((x) => x !== val) : [...prev, val],
                  )
                }
              />
            </div>

            {/* Interés principal (selección múltiple, ancho completo) */}
            <div className="mt-5 min-w-0">
              <MultiSelectField
                id="join-interest"
                label={form.fields.mainInterest.label}
                placeholder={form.fields.mainInterest.placeholder}
                options={form.fields.mainInterest.options}
                selected={mainInterests}
                onToggle={(val) =>
                  setMainInterests((prev) =>
                    prev.includes(val) ? prev.filter((x) => x !== val) : [...prev, val],
                  )
                }
              />
            </div>

            {/* ¿Cómo te enteraste de NORMA? (opcional) */}
            <div className="mt-5 min-w-0">
              <label htmlFor="join-source" className="block text-[14px] font-bold text-[#00204B]">
                {form.fields.howDidYouHear.label}{' '}
                <span className="font-semibold italic text-[#00204B]">
                  {form.fields.howDidYouHear.optionalLabel}
                </span>
              </label>
              <div className="relative mt-2 min-w-0">
                <select
                  id="join-source"
                  value={howDidYouHear}
                  onChange={(e) => setHowDidYouHear(e.target.value)}
                  className={`h-[50px] w-full min-w-0 max-w-full appearance-none truncate rounded-[12px] border border-[#9CA3AF] bg-white pr-10 pl-4 text-[14px] outline-none transition focus:border-[#02F4FF] focus:ring-2 focus:ring-[#02F4FF]/30 ${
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

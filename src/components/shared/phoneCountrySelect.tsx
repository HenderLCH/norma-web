'use client'

import React, { useEffect, useMemo, useRef, useState } from 'react'
import * as Flags from 'country-flag-icons/react/3x2'
import {
  ALL_COUNTRIES,
  formatPhoneInputForCountry,
  type CountryOption,
} from '@/src/lib/phoneCountries'

export function CountryFlag({ code }: { code: string }) {
  const FlagComponent = (Flags as Record<string, React.ComponentType<{ className?: string }>>)[code]
  if (!FlagComponent) {
    return (
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#061D54] text-[10px] font-bold text-white">
        {code}
      </span>
    )
  }
  return (
    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center overflow-hidden rounded-full shadow-[0_0_0_1px_rgba(0,0,0,0.08)]">
      <FlagComponent className="h-6 w-9 max-w-none shrink-0" />
    </span>
  )
}

interface PhoneCountryInputProps {
  id: string
  label: string
  country: CountryOption
  phone: string
  onCountryChange: (next: CountryOption) => void
  onPhoneChange: (next: string) => void
  required?: boolean
  heightClass?: string
}

export function PhoneCountryInput({
  id,
  label,
  country,
  phone,
  onCountryChange,
  onPhoneChange,
  required = true,
  heightClass = 'h-[50px]',
}: PhoneCountryInputProps) {
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState('')
  const dropdownRef = useRef<HTMLDivElement | null>(null)
  const searchInputRef = useRef<HTMLInputElement | null>(null)

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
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

  useEffect(() => {
    if (open) {
      setSearch('')
      setTimeout(() => searchInputRef.current?.focus(), 0)
    }
  }, [open])

  const filteredCountries = useMemo(() => {
    const q = search.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    if (!q) return ALL_COUNTRIES
    return ALL_COUNTRIES.filter((c) => {
      const normalizedName = c.name
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
      return (
        normalizedName.includes(q) ||
        c.dialCode.includes(q) ||
        c.code.toLowerCase().includes(q)
      )
    })
  }, [search])

  return (
    <div className="min-w-0 w-full">
      <label htmlFor={id} className="block text-[14px] font-bold text-[#00204B]">
        {label}
      </label>

      <div
        ref={dropdownRef}
        className={`relative mt-1.5 flex ${heightClass} min-w-0 w-full items-center rounded-[12px] border border-[#9CA3AF] bg-white transition focus-within:border-[#02F4FF] focus-within:ring-2 focus-within:ring-[#02F4FF]/30`}
      >
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-label={`País seleccionado: ${country.name} (${country.dialCode})`}
          className="flex h-full shrink-0 cursor-pointer items-center gap-1.5 rounded-l-[12px] px-2.5 transition hover:bg-gray-50 sm:px-3"
        >
          <CountryFlag code={country.code} />
          <span className="text-[13.5px] font-medium text-[#141414]">{country.dialCode}</span>
          <svg
            className={`pointer-events-none h-4 w-4 text-[#141414] transition-transform ${
              open ? 'rotate-180' : ''
            }`}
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
        </button>

        <input
          id={id}
          type="tel"
          inputMode="numeric"
          value={phone}
          onChange={(e) => onPhoneChange(formatPhoneInputForCountry(e.target.value, country))}
          placeholder={country.example}
          required={required}
          className="h-full min-w-0 flex-1 rounded-r-[12px] bg-transparent pr-3 pl-1 text-[14px] text-[#141414] outline-none placeholder:text-[#6B7280]"
        />

        {open && (
          <div className="absolute top-[calc(100%+6px)] left-0 z-40 w-[280px] max-w-[calc(100vw-48px)] overflow-hidden rounded-[14px] border border-[#02F4FF] bg-white shadow-xl">
            <div className="border-b border-gray-100 p-2">
              <input
                ref={searchInputRef}
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar país o código (+58)..."
                className="h-9 w-full rounded-[8px] border border-gray-200 bg-gray-50 px-3 text-[13px] text-[#141414] outline-none focus:border-[#02F4FF] focus:bg-white"
              />
            </div>

            <ul role="listbox" className="max-h-[220px] overflow-y-auto py-1">
              {filteredCountries.length === 0 ? (
                <li className="px-3.5 py-2.5 text-center text-[13px] text-[#6B7280]">
                  No se encontraron países.
                </li>
              ) : (
                filteredCountries.map((c) => (
                  <li key={c.code}>
                    <button
                      type="button"
                      onClick={() => {
                        onCountryChange(c)
                        onPhoneChange(formatPhoneInputForCountry(phone, c))
                        setOpen(false)
                      }}
                      className={`flex w-full cursor-pointer items-center gap-2.5 px-3.5 py-2 text-left text-[13.5px] transition hover:bg-[#EBFBFF] ${
                        c.code === country.code
                          ? 'bg-[#EBFBFF] font-semibold text-[#00204B]'
                          : 'text-[#141414]'
                      }`}
                    >
                      <CountryFlag code={c.code} />
                      <span className="flex-1 truncate">{c.name}</span>
                      <span className="shrink-0 text-[12.5px] text-[#6B7280]">{c.dialCode}</span>
                    </button>
                  </li>
                ))
              )}
            </ul>
          </div>
        )}
      </div>
    </div>
  )
}

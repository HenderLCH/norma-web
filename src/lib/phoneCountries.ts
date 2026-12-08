import {
  AsYouType,
  getCountries,
  getCountryCallingCode,
  getExampleNumber,
  parsePhoneNumberFromString,
  type CountryCode,
} from 'libphonenumber-js'
import examples from 'libphonenumber-js/examples.mobile.json'

export interface CountryOption {
  code: CountryCode
  name: string
  dialCode: string
  example: string
  maxDigits: number
  usesTrunkZero: boolean
}

const regionNames =
  typeof Intl !== 'undefined' && Intl.DisplayNames
    ? new Intl.DisplayNames(['es'], { type: 'region' })
    : null

function formatNationalWithPrefix(
  digits: string,
  code: CountryCode,
  usesTrunkZero: boolean,
): string {
  if (!digits) return ''
  if (usesTrunkZero) {
    const formatted = new AsYouType(code).input(`0${digits}`).replace(/^0+/, '').trim()
    if (formatted) return formatted
  }
  return new AsYouType(code).input(digits)
}

function buildAllCountries(): CountryOption[] {
  const all = getCountries().map((code) => {
    const dialCode = `+${getCountryCallingCode(code)}`
    const ex = getExampleNumber(code, examples)
    const nationalEx = ex?.nationalNumber || '123456789'
    const natFormatted = ex ? ex.formatNational() : nationalEx
    const usesTrunkZero = natFormatted.startsWith('0')
    const example = ex
      ? formatNationalWithPrefix(nationalEx, code, usesTrunkZero)
      : nationalEx
    const displayName = regionNames?.of(code) || code
    const maxDigits = code === 'VE' ? 10 : Math.max(nationalEx.length + 1, 7)

    return {
      code,
      name: displayName,
      dialCode,
      example,
      maxDigits,
      usesTrunkZero,
    }
  })

  return all.sort((a, b) => {
    if (a.code === 'VE') return -1
    if (b.code === 'VE') return 1
    return a.name.localeCompare(b.name, 'es')
  })
}

export const ALL_COUNTRIES: CountryOption[] = buildAllCountries()

export function getCountryByCode(code?: string): CountryOption {
  const upper = (code || 'VE').toUpperCase() as CountryCode
  return ALL_COUNTRIES.find((c) => c.code === upper) || ALL_COUNTRIES[0]
}

export function formatPhoneInputForCountry(raw: string, country: CountryOption): string {
  let digits = raw.replace(/\D/g, '')
  if (country.usesTrunkZero && digits.startsWith('0')) {
    digits = digits.slice(1)
  }
  digits = digits.slice(0, country.maxDigits)
  if (!digits) return ''
  return formatNationalWithPrefix(digits, country.code, country.usesTrunkZero)
}

export function validatePhoneForCountry(
  rawPhone: string,
  countryCode: string,
): { valid: boolean; e164: string; error?: string } {
  const country = getCountryByCode(countryCode)
  const parsed = parsePhoneNumberFromString(rawPhone, country.code)

  if (!parsed || !parsed.isValid()) {
    return {
      valid: false,
      e164: '',
      error: `Ingresa un número de teléfono válido para ${country.name} (ej. ${country.example}).`,
    }
  }

  const formattedNational = formatNationalWithPrefix(
    parsed.nationalNumber,
    country.code,
    country.usesTrunkZero,
  )

  return {
    valid: true,
    e164: `${country.dialCode} ${formattedNational}`.trim(),
  }
}

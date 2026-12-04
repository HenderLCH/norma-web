import cookieConsentConfig from '@/src/config/cookieConsentConfig.json'

export type CookieCategoryKey = 'necessary' | 'analytics' | 'personalization' | 'marketing'

export interface CookieConsentState {
  version: number
  updatedAt: string
  necessary: true
  analytics: boolean
  personalization: boolean
  marketing: boolean
}

const COOKIE_NAME = cookieConsentConfig.cookieName || 'norma_cookie_consent'
const MAX_AGE = cookieConsentConfig.cookieMaxAgeSeconds || 31536000
const CONSENT_VERSION = cookieConsentConfig.consentVersion || 1

export function readCookieConsent(): CookieConsentState | null {
  if (typeof document === 'undefined') return null

  try {
    const match = document.cookie
      .split('; ')
      .find((row) => row.startsWith(`${COOKIE_NAME}=`))
    if (match) {
      const raw = decodeURIComponent(match.slice(COOKIE_NAME.length + 1))
      const parsed = JSON.parse(raw) as Partial<CookieConsentState>
      if (parsed && parsed.version === CONSENT_VERSION && parsed.necessary === true) {
        return {
          version: CONSENT_VERSION,
          updatedAt: parsed.updatedAt || new Date().toISOString(),
          necessary: true,
          analytics: Boolean(parsed.analytics),
          personalization: Boolean(parsed.personalization),
          marketing: Boolean(parsed.marketing),
        }
      }
    }
  } catch {
    // Ignore malformed cookie
  }

  try {
    const lsRaw = window.localStorage.getItem(COOKIE_NAME)
    if (lsRaw) {
      const parsed = JSON.parse(lsRaw) as Partial<CookieConsentState>
      if (parsed && parsed.version === CONSENT_VERSION && parsed.necessary === true) {
        return {
          version: CONSENT_VERSION,
          updatedAt: parsed.updatedAt || new Date().toISOString(),
          necessary: true,
          analytics: Boolean(parsed.analytics),
          personalization: Boolean(parsed.personalization),
          marketing: Boolean(parsed.marketing),
        }
      }
    }
  } catch {
    // Ignore storage errors
  }

  return null
}

export function saveCookieConsent(
  prefs: Pick<CookieConsentState, 'analytics' | 'personalization' | 'marketing'>,
): CookieConsentState {
  const state: CookieConsentState = {
    version: CONSENT_VERSION,
    updatedAt: new Date().toISOString(),
    necessary: true,
    analytics: Boolean(prefs.analytics),
    personalization: Boolean(prefs.personalization),
    marketing: Boolean(prefs.marketing),
  }

  if (typeof document !== 'undefined') {
    const serialized = JSON.stringify(state)
    const secureFlag = window.location.protocol === 'https:' ? '; Secure' : ''
    document.cookie = `${COOKIE_NAME}=${encodeURIComponent(serialized)}; Path=/; Max-Age=${MAX_AGE}; SameSite=Lax${secureFlag}`

    try {
      window.localStorage.setItem(COOKIE_NAME, serialized)
    } catch {
      // Ignore storage quota errors
    }

    window.dispatchEvent(new CustomEvent('norma:cookie-consent-updated', { detail: state }))
  }

  return state
}

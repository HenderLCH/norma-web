export type ContactSubmissionType = 'service' | 'registration' | 'academy' | 'contact'

export interface ContactFormPayload {
  submissionType?: ContactSubmissionType
  fullName: string
  email: string
  phone?: string
  countryCode?: string
  profileType?: string
  company?: string
  serviceName?: string
  eventTitle?: string
  mainInterest?: string
  howDidYouHear?: string
  acceptedCommunications?: boolean
  subject?: string
  message: string
  /** Token de Google reCAPTCHA v3 (requerido en producción cuando RECAPTCHA_SECRET_KEY está configurado) */
  recaptchaToken?: string
  /** Campo trampa anti-bots (honeypot); debe llegar vacío */
  website?: string
}

export interface BrevoEmailResult {
  ok: boolean
  messageId?: string
  contactSynced?: boolean
  error?: string
}

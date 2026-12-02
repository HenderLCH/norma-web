export interface ContactFormPayload {
  fullName: string
  email: string
  phone?: string
  profileType?: string
  subject?: string
  message: string
  /** Campo trampa anti-bots (honeypot); debe llegar vacío */
  website?: string
}

export interface BrevoEmailResult {
  ok: boolean
  messageId?: string
  contactSynced?: boolean
  error?: string
}

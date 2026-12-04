import type { SeoDto } from './landingPage'

export interface LegalBulletDto {
  id?: string
  text: string
}

export interface LegalSectionDto {
  id?: string
  title: string
  body: string
  bullets?: LegalBulletDto[]
}

export interface LegalPageDto {
  id: number | string
  slug: string
  title: string
  subtitle?: string
  introText?: string
  sections?: LegalSectionDto[]
  updatedAt?: string
  seo?: SeoDto
}

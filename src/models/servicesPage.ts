import type { SeoDto } from './landingPage'

export interface ServiceTextItemDto {
  id?: string
  text: string
}

export interface ServiceDetailDto {
  id: number | string
  slug: string
  displayOrder?: number
  isActive?: boolean

  title: string
  shortDescription: string
  iconUrl: string

  heroTitlePrefix: string
  heroTitleHighlight: string
  heroSubtitle: string
  heroImageUrl?: string
  heroWaveUrl?: string

  includesTitle: string
  includesDescription: string

  gestionsTitle: string
  gestions: ServiceTextItemDto[]

  idealForTitle: string
  idealForItems: ServiceTextItemDto[]

  requirementsTitle: string
  requirements: ServiceTextItemDto[]

  importantInfoTitle: string
  importantInfoText: string

  ctaTitlePrefix: string
  ctaTitleHighlight: string
  ctaButtonText: string
  ctaButtonUrl: string
  ctaImageUrl?: string

  seo: SeoDto
}

export interface ServicesPageDto {
  heroTitlePrefix: string
  heroTitleHighlight: string
  heroSubtitle: string
  heroImageUrl?: string
  heroWaveUrl?: string

  servicesTitle: string
  servicesSubtitle: string

  ctaTitlePrefix: string
  ctaTitleHighlight: string
  ctaDescription: string
  ctaButtonText: string
  ctaButtonUrl: string
  ctaImageUrl?: string

  seo: SeoDto
}

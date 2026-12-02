import type { SeoDto } from './landingPage'

export interface AboutPillarDto {
  title: string
  description: string
  imageUrl: string
}

export interface AboutValueDto {
  title: string
  description: string
  iconUrl: string
}

export interface AboutAreaDto {
  title: string
  description: string
  iconUrl: string
}

export interface AboutPageDto {
  heroTitlePrefix: string
  heroTitleHighlight: string
  heroSubtitle: string
  heroImageUrl?: string
  heroWaveUrl?: string

  whoEyebrow: string
  whoTitle: string
  whoDescription: string
  whoImageUrl: string

  pillars: AboutPillarDto[]

  visionEyebrow: string
  visionTitle: string
  visionDescription: string
  visionImageUrl: string

  experienceTitlePrefix: string
  experienceTitleHighlight: string
  experienceDescription: string
  experienceImageUrl: string

  proposalEyebrow: string
  proposalTitle: string
  proposalDescription: string
  proposalImageUrl: string

  valuesTitle: string
  values: AboutValueDto[]

  areasTitle: string
  areas: AboutAreaDto[]

  ctaTitlePrefix: string
  ctaTitleHighlight: string
  ctaDescription: string
  ctaButtonText: string
  ctaButtonUrl: string
  ctaImageUrl: string

  seo: SeoDto
}

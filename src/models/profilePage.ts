import type { SeoDto } from './landingPage'

export interface ProfileFeatureBlockDto {
  id?: string
  title: string
  description: string
  secondaryDescription?: string
  imageUrl: string
  imagePosition?: 'left' | 'right'
}

export interface ProfileSupportAreaDto {
  id?: string
  title: string
  description: string
  iconUrl: string
}

export interface ProfilePageDto {
  id: number | string
  slug: string
  title: string

  heroTitlePrefix: string
  heroTitleHighlight: string
  heroSubtitle: string
  heroImageUrl?: string
  heroWaveUrl?: string

  featureBlocks: ProfileFeatureBlockDto[]

  areasTitle: string
  areasSubtitle?: string
  supportAreas: ProfileSupportAreaDto[]

  ctaTitlePrefix: string
  ctaTitleHighlight: string
  ctaDescription: string
  ctaButtonText: string
  ctaButtonUrl: string
  ctaImageUrl?: string
  ctaOverlayImageUrl?: string

  seo: SeoDto
}

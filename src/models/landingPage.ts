import type { RadarArticleDto } from './radarPage'

export const CMS_URL = (process.env.NEXT_PUBLIC_CMS_URL || 'http://localhost:3000').replace(/\/$/, '')

export interface NavLinkDto {
  label: string
  href: string
  active?: boolean
}

export interface HeaderDto {
  logoUrl: string
  navLinks: NavLinkDto[]
  ctaButtonText: string
  ctaButtonUrl: string
}

export interface SocialLinkDto {
  platform: string
  url: string
  iconUrl: string
}

export interface FooterLinkDto {
  label: string
  href: string
}

export interface FooterDto {
  logoUrl: string
  aboutText: string
  col1Title: string
  col1Links: FooterLinkDto[]
  col2Title: string
  col2Links: FooterLinkDto[]
  contactTitle: string
  contactEmail: string
  businessHours: string
  officeAddressLine1: string
  officeAddressLine2: string
  ctaButtonText: string
  ctaButtonUrl: string
  socialLinks: SocialLinkDto[]
  copyrightText: string
  legalLinksText: string
}

export interface PillarDto {
  title: string
  description: string
  iconUrl: string
}

export interface SolutionCardDto {
  title: string
  description: string
  imageUrl: string
  href: string
}

export interface AdvisoryBulletDto {
  text: string
}

export interface RadarCardDto {
  title: string
  description: string
  imageUrl: string
  linkText: string
  linkUrl: string
}

export interface ExpressCardDto {
  title: string
  description: string
  iconUrl: string
}

export interface SeoDto {
  metaTitle: string
  metaDescription: string
  keywords?: string
  ogImageUrl: string
  noIndex?: boolean
}

export interface LandingPageDto {
  heroTitleLine1: string
  heroTitleHighlight: string
  heroSubtitle: string
  primaryCtaText: string
  primaryCtaUrl: string
  heroImageUrl: string
  heroWaveUrl: string

  whyTitle: string
  whySubtitle: string
  pillars: PillarDto[]

  midBannerHighlight: string
  midBannerTitle: string
  midBannerSubtitle: string
  midBannerWatermarkUrl: string
  midBannerLeftWaveUrl: string
  midBannerRightWaveUrl: string

  solutionsTitle: string
  solutionsSubtitle: string
  solutionsCards: SolutionCardDto[]

  advisoryTitleLine1: string
  advisoryTitlePrefix: string
  advisoryTitleHighlight: string
  advisoryBullets: AdvisoryBulletDto[]
  advisoryCtaText: string
  advisoryCtaUrl: string
  advisoryImageUrl: string
  advisoryWaveUrl: string
  advisoryWatermarkUrl: string
  advisoryCheckIconUrl: string

  radarTitle: string
  radarSubtitle: string
  radarCtaText: string
  radarCtaUrl: string
  featuredRadarArticles?: (RadarArticleDto | number | string)[]
  radarCards?: RadarCardDto[]

  academyTitleStart: string
  academyTitleHighlight: string
  academyTitleEnd: string
  academyDescription: string
  academyCtaText: string
  academyCtaUrl: string
  academyImageUrl: string
  academyWaveUrl: string

  expressTitle: string
  expressSubtitle: string
  expressCtaText: string
  expressCtaUrl: string
  expressCards: ExpressCardDto[]

  stayInformedTitlePrefix: string
  stayInformedTitleHighlight: string
  stayInformedDescription: string
  stayInformedCtaText: string
  stayInformedCtaUrl: string
  stayInformedImageUrl: string

  seo: SeoDto
}

import type { SeoDto } from './landingPage'

export interface RadarCategoryDto {
  id?: string
  name: string
}

export interface RadarPageDto {
  heroTitlePrefix: string
  heroTitleHighlight: string
  heroSubtitle: string
  heroImageUrl?: string
  heroWaveUrl?: string
  allCategoriesLabel: string
  searchPlaceholder: string
  categories: RadarCategoryDto[]
  seo: SeoDto
}

export interface RadarKeyAspectDto {
  id?: string
  label: string
  description: string
}

export interface RadarArticleDto {
  id: number | string
  slug: string
  title: string
  category: string
  excerpt: string
  createdAt?: string
  readTime: string
  coverImageUrl?: string
  introContent?: string
  aspectsTitle?: string
  keyAspects?: RadarKeyAspectDto[]
  contentImageUrl?: string
  recommendationTitle?: string
  recommendationText?: string
  videoTitle?: string
  videoUrl?: string
  displayOrder?: number
  seo: SeoDto
}

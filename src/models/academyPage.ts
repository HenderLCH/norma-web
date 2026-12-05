import type { SeoDto } from './landingPage'

export interface AcademyCategoryDto {
  id?: string
  name: string
}

export interface AcademyPageDto {
  heroTitlePrefix: string
  heroTitleHighlight: string
  heroSubtitle: string
  heroImageUrl?: string
  heroWaveUrl?: string
  allCategoriesLabel: string
  searchPlaceholder: string
  categories: AcademyCategoryDto[]
  seo: SeoDto
}

export interface AcademyLearningDto {
  id?: string
  text: string
}

export interface AcademyEventDto {
  id: number | string
  slug: string
  title: string
  category: string
  excerpt: string
  eventDate: string
  startTime?: string
  duration: string
  modality: string
  priceLabel: string
  coverImageUrl?: string
  description?: string
  learningsTitle?: string
  learnings?: AcademyLearningDto[]
  speakerName?: string
  speakerRole?: string
  speakerBio?: string
  speakerPhotoUrl?: string
  importantTitle?: string
  importantNote?: string
  videoTitle?: string
  videoUrl?: string
  enrollButtonText?: string
  enrollUrl?: string
  displayOrder?: number
  seo: SeoDto
}

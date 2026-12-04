import { RadarArticleDto, RadarPageDto } from '@/src/models/radarPage'
import { fetchCMS } from '.'

interface PaginatedResponse<T> {
  docs: T[]
}

export async function getRadarPageData(): Promise<RadarPageDto> {
  return fetchCMS<RadarPageDto>('/api/globals/vista-radar')
}

export async function getRadarArticles(): Promise<RadarArticleDto[]> {
  const res = await fetchCMS<PaginatedResponse<RadarArticleDto>>(
    '/api/radar-articles?sort=displayOrder&limit=50',
  )
  return res.docs || []
}

export async function getRecentRadarArticles(limit = 6): Promise<RadarArticleDto[]> {
  const res = await fetchCMS<PaginatedResponse<RadarArticleDto>>(
    `/api/radar-articles?sort=-createdAt&limit=${limit}`,
  )
  return res.docs || []
}

export async function getRadarArticleBySlug(slug: string): Promise<RadarArticleDto | null> {
  const res = await fetchCMS<PaginatedResponse<RadarArticleDto>>(
    `/api/radar-articles?where[slug][equals]=${encodeURIComponent(slug)}&limit=1`,
  )
  return res.docs?.[0] || null
}

import type { AcademyEventDto, AcademyPageDto } from '@/src/models/academyPage'
import { fetchCMS } from '.'

interface PaginatedResponse<T> {
  docs: T[]
}

export async function getAcademyPageData(): Promise<AcademyPageDto> {
  return fetchCMS<AcademyPageDto>('/api/globals/vista-academia')
}

export async function getAcademyEvents(): Promise<AcademyEventDto[]> {
  const res = await fetchCMS<PaginatedResponse<AcademyEventDto>>(
    '/api/academy-events?sort=displayOrder&limit=50',
  )
  return res.docs || []
}

export async function getAcademyEventBySlug(slug: string): Promise<AcademyEventDto | null> {
  const res = await fetchCMS<PaginatedResponse<AcademyEventDto>>(
    `/api/academy-events?where[slug][equals]=${encodeURIComponent(slug)}&limit=1`,
  )
  return res.docs?.[0] || null
}

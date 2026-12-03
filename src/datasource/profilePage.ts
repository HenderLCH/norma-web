import { ProfilePageDto } from '@/src/models/profilePage'
import { fetchCMS } from '.'

interface PaginatedResponse<T> {
  docs: T[]
}

export async function getProfileBySlug(slug: string): Promise<ProfilePageDto | null> {
  const res = await fetchCMS<PaginatedResponse<ProfilePageDto>>(
    `/api/profiles?where[slug][equals]=${encodeURIComponent(slug)}&limit=1`,
  )
  return res.docs?.[0] || null
}

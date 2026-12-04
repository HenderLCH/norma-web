import type { LegalPageDto } from '@/src/models/legalPage'
import { fetchCMS } from '.'

interface PaginatedResponse<T> {
  docs: T[]
}

export async function getLegalPageBySlug(slug: string): Promise<LegalPageDto | null> {
  const res = await fetchCMS<PaginatedResponse<LegalPageDto>>(
    `/api/legal-pages?where[slug][equals]=${encodeURIComponent(slug)}&limit=1`,
  )
  return res.docs?.[0] || null
}

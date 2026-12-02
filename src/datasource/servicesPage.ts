import { ServiceDetailDto, ServicesPageDto } from '@/src/models/servicesPage'
import { SeoDto } from '@/src/models/landingPage'
import { fetchCMS } from '.'

interface PaginatedResponse<T> {
  docs: T[]
}

export async function getServicesPageData(): Promise<ServicesPageDto> {
  return fetchCMS<ServicesPageDto>('/api/globals/vista-servicios?depth=1')
}

export async function getServicesPageSeoData(): Promise<SeoDto> {
  const data = await getServicesPageData()
  return data.seo
}

export async function getServicesCatalog(): Promise<ServiceDetailDto[]> {
  const res = await fetchCMS<PaginatedResponse<ServiceDetailDto>>(
    '/api/services?where[isActive][equals]=true&sort=displayOrder&limit=50',
  )
  return res.docs || []
}

export async function getServiceBySlug(slug: string): Promise<ServiceDetailDto | null> {
  const res = await fetchCMS<PaginatedResponse<ServiceDetailDto>>(
    `/api/services?where[slug][equals]=${encodeURIComponent(slug)}&limit=1`,
  )
  return res.docs?.[0] || null
}

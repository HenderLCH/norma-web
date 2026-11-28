import { fetchCMS } from './index'
import { LandingPageDto, SeoDto } from '@/src/models/landingPage'

export async function getLandingPageData(): Promise<LandingPageDto> {
  return fetchCMS<LandingPageDto>('/api/globals/vista-home?depth=1')
}

export async function getLandingPageSeoData(): Promise<SeoDto> {
  const data = await getLandingPageData()
  return data.seo
}

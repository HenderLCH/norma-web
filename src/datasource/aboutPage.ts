import { AboutPageDto } from '@/src/models/aboutPage'
import { SeoDto } from '@/src/models/landingPage'
import { fetchCMS } from '.'

export async function getAboutPageData(): Promise<AboutPageDto> {
  return fetchCMS<AboutPageDto>('/api/globals/vista-conocenos?depth=1')
}

export async function getAboutPageSeoData(): Promise<SeoDto> {
  const data = await getAboutPageData()
  return data.seo
}

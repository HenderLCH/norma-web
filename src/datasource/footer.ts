import { fetchCMS } from './index'
import { FooterDto } from '@/src/models/landingPage'

export async function getFooterData(): Promise<FooterDto> {
  return fetchCMS<FooterDto>('/api/globals/footer-content?depth=1')
}

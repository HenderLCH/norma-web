import { fetchCMS } from './index'
import { HeaderDto } from '@/src/models/landingPage'

export async function getHeaderData(): Promise<HeaderDto> {
  return fetchCMS<HeaderDto>('/api/globals/header-nav?depth=1')
}

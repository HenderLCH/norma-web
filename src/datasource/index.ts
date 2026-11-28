import { CMS_URL } from '@/src/models/landingPage'

export async function fetchCMS<T>(endpoint: string): Promise<T> {
  const res = await fetch(`${CMS_URL}${endpoint}`, {
    cache: 'no-store',
  })
  if (!res.ok) {
    throw new Error(`Error fetching CMS endpoint ${endpoint}: ${res.status}`)
  }
  return (await res.json()) as T
}

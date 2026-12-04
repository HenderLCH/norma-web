import type { JoinPageDto } from '@/src/models/joinPage'
import joinFormConfig from '@/src/config/joinFormConfig.json'
import { fetchCMS } from '.'

const fallbackJoinPage: JoinPageDto = {
  heroTitleLine1: joinFormConfig.hero.titleLine1,
  heroTitleHighlight: joinFormConfig.hero.titleHighlight,
  heroSubtitle: joinFormConfig.hero.subtitle,
  backgroundImageUrl: joinFormConfig.hero.backgroundImage,
  seo: {
    metaTitle: joinFormConfig.seo.metaTitle,
    metaDescription: joinFormConfig.seo.metaDescription,
    ogImageUrl: '',
  },
}

export async function getJoinPageData(): Promise<JoinPageDto> {
  try {
    const data = await fetchCMS<JoinPageDto>('/api/globals/vista-unete')
    if (!data || (!data.heroTitleLine1 && !data.heroTitleHighlight)) {
      return fallbackJoinPage
    }
    return data
  } catch {
    return fallbackJoinPage
  }
}

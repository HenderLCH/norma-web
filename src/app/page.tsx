import { Metadata } from 'next'
import { getLandingPageData, getLandingPageSeoData } from '@/src/datasource/landingPage'
import { getRecentRadarArticles } from '@/src/datasource/radarPage'
import { generateMetadataObject } from '@/src/components/seo/seoMetadata'
import type { RadarArticleDto } from '@/src/models/radarPage'
import { HeroSection } from './components/hero/hero'
import { WhyNormaSection } from './components/whyNorma'
import { SolutionsSection } from './components/solutions'
import { RadarSection } from './components/radar'
import { AcademySection } from './components/academy'
import { ExpressServicesSection } from './components/expressServices'
import { StayInformedSection } from './components/stayInformed'
import { WelcomeLaunchModal } from './components/welcomeLaunchModal'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const seoData = await getLandingPageSeoData()
  return generateMetadataObject(seoData)
}

function resolveHomeRadarArticles(
  featured: (RadarArticleDto | number | string)[] | undefined,
  recent: RadarArticleDto[],
): RadarArticleDto[] {
  const selected: RadarArticleDto[] = []
  const seen = new Set<string>()

  for (const item of featured || []) {
    if (selected.length >= 3) break
    let article: RadarArticleDto | undefined
    if (typeof item === 'object' && item !== null && 'slug' in item) {
      article = item
    } else {
      article = recent.find((r) => String(r.id) === String(item))
    }
    if (article && !seen.has(article.slug)) {
      seen.add(article.slug)
      selected.push(article)
    }
  }

  for (const art of recent) {
    if (selected.length >= 3) break
    if (!seen.has(art.slug)) {
      seen.add(art.slug)
      selected.push(art)
    }
  }

  return selected
}

export default async function Home() {
  const [landingPageData, recentRadarArticles] = await Promise.all([
    getLandingPageData(),
    getRecentRadarArticles(6).catch(() => [] as RadarArticleDto[]),
  ])

  const homeRadarArticles = resolveHomeRadarArticles(
    landingPageData.featuredRadarArticles,
    recentRadarArticles,
  )

  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center">
      <HeroSection {...landingPageData} />
      <WhyNormaSection {...landingPageData} />
      <SolutionsSection {...landingPageData} />
      <RadarSection
        radarTitle={landingPageData.radarTitle}
        radarSubtitle={landingPageData.radarSubtitle}
        radarCtaText={landingPageData.radarCtaText}
        radarCtaUrl={landingPageData.radarCtaUrl}
        articles={homeRadarArticles}
      />
      <AcademySection {...landingPageData} />
      <ExpressServicesSection {...landingPageData} />
      <StayInformedSection {...landingPageData} />
      <WelcomeLaunchModal />
    </div>
  )
}

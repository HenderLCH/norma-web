import React, { Suspense } from 'react'
import { Metadata } from 'next'
import { getRadarArticles, getRadarPageData } from '@/src/datasource/radarPage'
import { generateMetadataObject } from '@/src/components/seo/seoMetadata'
import { PageHero } from '@/src/components/shared/pageHero'
import { RadarListingClient } from './components/radarListingClient'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const data = await getRadarPageData()
  return generateMetadataObject(data.seo)
}

export default async function RadarNormaPage() {
  const [pageData, articles] = await Promise.all([getRadarPageData(), getRadarArticles()])

  return (
    <div className="flex min-h-screen w-full flex-col items-center">
      <PageHero
        titlePrefix={pageData.heroTitlePrefix}
        titleHighlight={pageData.heroTitleHighlight}
        subtitle={pageData.heroSubtitle}
        heroImageUrl={pageData.heroImageUrl}
        heroWaveUrl={pageData.heroWaveUrl}
        imagePosition="right"
        mobileWavePosition="right"
        titleSize="default"
        fullCoverWave
      />

      <Suspense fallback={null}>
        <RadarListingClient
          allLabel={pageData.allCategoriesLabel || 'Todos'}
          searchPlaceholder={pageData.searchPlaceholder || 'Buscar artículo, guía o tema...'}
          categories={pageData.categories || []}
          articles={articles}
        />
      </Suspense>
    </div>
  )
}

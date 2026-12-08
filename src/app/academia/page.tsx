import React, { Suspense } from 'react'
import type { Metadata } from 'next'
import { getAcademyEvents, getAcademyPageData } from '@/src/datasource/academyPage'
import { generateMetadataObject } from '@/src/components/seo/seoMetadata'
import { PageHero } from '@/src/components/shared/pageHero'
import { AcademyListingClient } from './components/academyListingClient'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const data = await getAcademyPageData()
  return generateMetadataObject(data.seo)
}

export default async function AcademiaPage() {
  const [pageData, events] = await Promise.all([getAcademyPageData(), getAcademyEvents()])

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
        <AcademyListingClient
          allLabel={pageData.allCategoriesLabel || 'Todos'}
          searchPlaceholder={pageData.searchPlaceholder || 'Buscar en la Academia...'}
          categories={pageData.categories || []}
          events={events}
        />
      </Suspense>
    </div>
  )
}

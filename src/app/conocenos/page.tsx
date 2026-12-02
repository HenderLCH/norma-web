import { Metadata } from 'next'
import { getAboutPageData, getAboutPageSeoData } from '@/src/datasource/aboutPage'
import { generateMetadataObject } from '@/src/components/seo/seoMetadata'
import { AboutHeroSection } from './components/aboutHero'
import { WhoWeAreSection } from './components/whoWeAre'
import { VisionExperienceSection } from './components/visionExperience'
import { ProposalValuesAreasSection } from './components/proposalValuesAreas'
import { AboutCtaBannerSection } from './components/aboutCtaBanner'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const seoData = await getAboutPageSeoData()
  return generateMetadataObject(seoData)
}

export default async function ConocenosPage() {
  const aboutData = await getAboutPageData()

  return (
    <div className="flex min-h-screen w-full flex-col items-center">
      <AboutHeroSection {...aboutData} />
      <WhoWeAreSection {...aboutData} />
      <VisionExperienceSection {...aboutData} />
      <ProposalValuesAreasSection {...aboutData} />
      <AboutCtaBannerSection {...aboutData} />
    </div>
  )
}

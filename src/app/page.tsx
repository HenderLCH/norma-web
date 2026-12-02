import { Metadata } from 'next'
import { getLandingPageData, getLandingPageSeoData } from '@/src/datasource/landingPage'
import { generateMetadataObject } from '@/src/components/seo/seoMetadata'
import { HeroSection } from './components/hero/hero'
import { WhyNormaSection } from './components/whyNorma'
import { SolutionsSection } from './components/solutions'
import { RadarSection } from './components/radar'
import { AcademySection } from './components/academy'
import { ExpressServicesSection } from './components/expressServices'
import { StayInformedSection } from './components/stayInformed'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const seoData = await getLandingPageSeoData()
  return generateMetadataObject(seoData)
}

export default async function Home() {
  const landingPageData = await getLandingPageData()

  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center">
      <HeroSection {...landingPageData} />
      <WhyNormaSection {...landingPageData} />
      <SolutionsSection {...landingPageData} />
      <RadarSection {...landingPageData} />
      <AcademySection {...landingPageData} />
      <ExpressServicesSection {...landingPageData} />
      <StayInformedSection {...landingPageData} />
    </div>
  )
}

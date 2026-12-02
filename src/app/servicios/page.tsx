import { Metadata } from 'next'
import {
  getServicesCatalog,
  getServicesPageData,
  getServicesPageSeoData,
} from '@/src/datasource/servicesPage'
import { generateMetadataObject } from '@/src/components/seo/seoMetadata'
import { PageHero } from '@/src/components/shared/pageHero'
import { CtaBannerSection } from '@/src/components/shared/ctaBannerSection'
import { ServicesGridSection } from './components/servicesGrid'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const seoData = await getServicesPageSeoData()
  return generateMetadataObject(seoData)
}

export default async function ServiciosPage() {
  const [servicesData, servicesCatalog] = await Promise.all([
    getServicesPageData(),
    getServicesCatalog(),
  ])

  return (
    <div className="flex min-h-screen w-full flex-col items-center">
      <PageHero
        titlePrefix={servicesData.heroTitlePrefix}
        titleHighlight={servicesData.heroTitleHighlight}
        subtitle={servicesData.heroSubtitle}
        heroImageUrl={servicesData.heroImageUrl}
        heroWaveUrl={servicesData.heroWaveUrl}
        imagePosition="left"
        titleSize="default"
      />
      <ServicesGridSection
        servicesTitle={servicesData.servicesTitle}
        servicesSubtitle={servicesData.servicesSubtitle}
        services={servicesCatalog}
      />
      <CtaBannerSection
        titlePrefix={servicesData.ctaTitlePrefix}
        titleHighlight={servicesData.ctaTitleHighlight}
        description={servicesData.ctaDescription}
        buttonText={servicesData.ctaButtonText}
        buttonUrl={servicesData.ctaButtonUrl}
        imageUrl={servicesData.ctaImageUrl}
      />
    </div>
  )
}

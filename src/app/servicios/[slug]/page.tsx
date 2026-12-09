import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getServiceBySlug, getServicesCatalog } from '@/src/datasource/servicesPage'
import { generateMetadataObject } from '@/src/components/seo/seoMetadata'
import { PageHero } from '@/src/components/shared/pageHero'
import { ServiceDetailContent } from './components/serviceDetailContent'

export const dynamic = 'force-dynamic'

interface ServiceDetailPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params
  const service = await getServiceBySlug(slug)
  if (!service) {
    return { title: 'Servicio no encontrado — NORMA' }
  }
  return generateMetadataObject(service.seo)
}

export default async function ServiceDetailPage({ params }: ServiceDetailPageProps) {
  const { slug } = await params
  const [service, catalog] = await Promise.all([
    getServiceBySlug(slug),
    getServicesCatalog().catch(() => []),
  ])

  if (!service) {
    notFound()
  }

  const availableServices = catalog.map((s) => ({ slug: s.slug, title: s.title }))

  return (
    <div className="flex min-h-screen w-full flex-col items-center">
      <PageHero
        titlePrefix={service.heroTitlePrefix}
        titleHighlight={service.heroTitleHighlight}
        subtitle={service.heroSubtitle}
        heroImageUrl={service.heroImageUrl}
        heroWaveUrl={service.heroWaveUrl}
        imagePosition="right"
        mobileWavePosition="right"
        titleSize="default"
        fullCoverWave
      />
      <ServiceDetailContent {...service} availableServices={availableServices} />
    </div>
  )
}

import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getProfileBySlug } from '@/src/datasource/profilePage'
import { generateMetadataObject } from '@/src/components/seo/seoMetadata'
import { PageHero } from '@/src/components/shared/pageHero'
import { SplitFeatureSection } from '@/src/components/shared/splitFeatureSection'
import { SupportAreasSection } from '@/src/components/shared/supportAreasSection'
import { CtaBannerSection } from '@/src/components/shared/ctaBannerSection'

export const dynamic = 'force-dynamic'

interface ProfileDetailPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: ProfileDetailPageProps): Promise<Metadata> {
  const { slug } = await params
  const profile = await getProfileBySlug(slug)
  if (!profile) {
    return { title: 'Solución no encontrada — NORMA' }
  }
  return generateMetadataObject(profile.seo)
}

export default async function ProfileDetailPage({ params }: ProfileDetailPageProps) {
  const { slug } = await params
  const profile = await getProfileBySlug(slug)

  if (!profile) {
    notFound()
  }

  return (
    <div className="flex min-h-screen w-full flex-col items-center">
      <PageHero
        titlePrefix={profile.heroTitlePrefix}
        titleHighlight={profile.heroTitleHighlight}
        subtitle={profile.heroSubtitle}
        heroImageUrl={profile.heroImageUrl}
        heroWaveUrl={profile.heroWaveUrl}
        imagePosition="right"
        titleSize="large"
      />

      {profile.featureBlocks?.map((block, idx) => (
        <SplitFeatureSection
          key={block.id || idx}
          title={block.title}
          description={block.description}
          secondaryDescription={block.secondaryDescription}
          imageUrl={block.imageUrl}
          imagePosition={block.imagePosition || (idx % 2 === 0 ? 'right' : 'left')}
          className={idx === 0 ? 'pt-14 pb-10' : 'py-10'}
        />
      ))}

      <SupportAreasSection
        title={profile.areasTitle}
        subtitle={profile.areasSubtitle}
        areas={profile.supportAreas}
      />

      <CtaBannerSection
        titlePrefix={profile.ctaTitlePrefix}
        titleHighlight={profile.ctaTitleHighlight}
        description={profile.ctaDescription}
        buttonText={profile.ctaButtonText}
        buttonUrl={profile.ctaButtonUrl}
        imageUrl={profile.ctaImageUrl}
        overlayImageUrl={profile.ctaOverlayImageUrl}
      />
    </div>
  )
}

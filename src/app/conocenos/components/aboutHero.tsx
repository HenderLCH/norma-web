import React from 'react'
import { AboutPageDto } from '@/src/models/aboutPage'
import { PageHero } from '@/src/components/shared/pageHero'

export function AboutHeroSection({
  heroTitlePrefix,
  heroTitleHighlight,
  heroSubtitle,
  heroImageUrl,
  heroWaveUrl,
}: AboutPageDto) {
  return (
    <PageHero
      titlePrefix={heroTitlePrefix}
      titleHighlight={heroTitleHighlight}
      subtitle={heroSubtitle}
      heroImageUrl={heroImageUrl}
      heroWaveUrl={heroWaveUrl}
      imagePosition="left"
      titleSize="large"
    />
  )
}

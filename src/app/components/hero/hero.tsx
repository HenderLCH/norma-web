import React from 'react'
import { LandingPageDto } from '@/src/models/landingPage'
import { PageHero } from '@/src/components/shared/pageHero'

export function HeroSection({
  heroTitleLine1,
  heroTitleHighlight,
  heroSubtitle,
  primaryCtaText,
  primaryCtaUrl,
  heroImageUrl,
  heroWaveUrl,
}: LandingPageDto) {
  return (
    <PageHero
      id="inicio"
      titlePrefix={heroTitleLine1}
      titleHighlight={heroTitleHighlight}
      subtitle={heroSubtitle}
      ctaText={primaryCtaText}
      ctaUrl={primaryCtaUrl}
      heroImageUrl={heroImageUrl}
      heroWaveUrl={heroWaveUrl}
      imagePosition="right"
      showDecorativeBars
      titleSize="default"
    />
  )
}

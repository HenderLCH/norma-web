import React from 'react'
import { AboutPageDto } from '@/src/models/aboutPage'
import { CtaBannerSection } from '@/src/components/shared/ctaBannerSection'

export function AboutCtaBannerSection({
  ctaTitlePrefix,
  ctaTitleHighlight,
  ctaDescription,
  ctaButtonText,
  ctaButtonUrl,
  ctaImageUrl,
}: AboutPageDto) {
  return (
    <CtaBannerSection
      titlePrefix={ctaTitlePrefix}
      titleHighlight={ctaTitleHighlight}
      description={ctaDescription}
      buttonText={ctaButtonText}
      buttonUrl={ctaButtonUrl}
      imageUrl={ctaImageUrl}
      splitFirstWord
    />
  )
}

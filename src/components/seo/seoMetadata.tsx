import type { Metadata } from 'next'
import { SeoDto } from '@/src/models/landingPage'

export function generateMetadataObject(seoData: SeoDto): Metadata {
  return {
    title: { absolute: seoData.metaTitle },
    description: seoData.metaDescription,
    keywords: seoData.keywords || undefined,
    robots: seoData.noIndex ? 'noindex, nofollow' : 'index, follow',
    openGraph: {
      title: seoData.metaTitle,
      description: seoData.metaDescription,
      images: seoData.ogImageUrl
        ? [{ url: seoData.ogImageUrl, alt: seoData.metaTitle }]
        : undefined,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: seoData.metaTitle,
      description: seoData.metaDescription,
      images: seoData.ogImageUrl ? [seoData.ogImageUrl] : undefined,
    },
  }
}

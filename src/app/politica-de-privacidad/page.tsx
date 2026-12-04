import React from 'react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getLegalPageBySlug } from '@/src/datasource/legalPage'
import { generateMetadataObject } from '@/src/components/seo/seoMetadata'
import { LegalPageView } from '@/src/components/shared/legalPageView'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const page = await getLegalPageBySlug('politica-de-privacidad')
  if (!page?.seo) return { title: 'Política de privacidad — NORMA' }
  return generateMetadataObject(page.seo)
}

export default async function PoliticaDePrivacidadPage() {
  const page = await getLegalPageBySlug('politica-de-privacidad')
  if (!page) notFound()
  return <LegalPageView page={page} />
}

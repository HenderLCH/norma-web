import React from 'react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getAcademyEventBySlug, getAcademyEvents } from '@/src/datasource/academyPage'
import { generateMetadataObject } from '@/src/components/seo/seoMetadata'
import { AcademyEventDetailView } from './components/academyEventDetailView'

export const dynamic = 'force-dynamic'

interface AcademyDetailPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: AcademyDetailPageProps): Promise<Metadata> {
  const { slug } = await params
  const event = await getAcademyEventBySlug(slug)
  if (!event) return { title: 'Actividad no encontrada — Academia NORMA' }
  return generateMetadataObject(event.seo)
}

export default async function AcademyEventDetailPage({ params }: AcademyDetailPageProps) {
  const { slug } = await params
  const [event, allEvents] = await Promise.all([
    getAcademyEventBySlug(slug),
    getAcademyEvents(),
  ])

  if (!event) notFound()

  const otherEvents = allEvents.filter((e) => e.slug !== event.slug).slice(0, 3)

  return <AcademyEventDetailView event={event} otherEvents={otherEvents} />
}

import React from 'react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getAcademyEventBySlug, getAcademyEvents } from '@/src/datasource/academyPage'
import { generateMetadataObject } from '@/src/components/seo/seoMetadata'
import { AcademyEventDetailView } from '@/src/app/academia/[slug]/components/academyEventDetailView'

export const dynamic = 'force-dynamic'

interface DirectEnrollPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: DirectEnrollPageProps): Promise<Metadata> {
  const { slug } = await params
  const event = await getAcademyEventBySlug(slug)
  if (!event) return { title: 'Inscripción no encontrada — Academia NORMA' }
  return generateMetadataObject({
    ...event.seo,
    metaTitle: `Inscripción: ${event.title} — Academia NORMA`,
  })
}

export default async function DirectAcademyEnrollPage({ params }: DirectEnrollPageProps) {
  const { slug } = await params
  const [event, allEvents] = await Promise.all([
    getAcademyEventBySlug(slug),
    getAcademyEvents(),
  ])

  if (!event) notFound()

  const otherEvents = allEvents.filter((e) => e.slug !== event.slug).slice(0, 3)

  return (
    <AcademyEventDetailView
      event={event}
      otherEvents={otherEvents}
      defaultOpenEnrollModal={!event.enrollUrl?.trim()}
    />
  )
}

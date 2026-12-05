import React from 'react'
import Link from 'next/link'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getAcademyEventBySlug, getAcademyEvents } from '@/src/datasource/academyPage'
import { generateMetadataObject } from '@/src/components/seo/seoMetadata'
import { RadarVideoPlayer } from '@/src/app/radar-norma/[slug]/components/radarVideoPlayer'
import { ArrowRightIcon } from '@/src/styles/icons/icons'
import { AcademyDetailTabs } from './components/academyDetailTabs'
import { AcademyEnrollTrigger } from './components/academyEnrollModal'

export const dynamic = 'force-dynamic'

interface AcademyDetailPageProps {
  params: Promise<{ slug: string }>
}

function pluralizeCategory(cat?: string): string {
  const map: Record<string, string> = {
    Taller: 'Talleres',
    Webinar: 'Webinars',
    Curso: 'Cursos',
    Charla: 'Charlas',
  }
  return (cat && map[cat]) || cat || ''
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
  const categoryPlural = pluralizeCategory(event.category)

  return (
    <article className="mx-auto w-full max-w-[1440px] px-6 pt-8 pb-16 lg:px-12 lg:pt-10 lg:pb-24 xl:px-[80px]">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-2 text-[13.5px] text-[#4A5568]"
      >
        <Link href="/" className="transition hover:text-[#00204B]">
          Inicio
        </Link>
        <span aria-hidden="true" className="text-[#94A3B8]">
          &rsaquo;
        </span>
        <Link href="/academia" className="transition hover:text-[#00204B]">
          Academia
        </Link>
        {event.category && (
          <>
            <span aria-hidden="true" className="text-[#94A3B8]">
              &rsaquo;
            </span>
            <Link
              href={`/academia?categoria=${encodeURIComponent(categoryPlural)}`}
              className="transition hover:text-[#00204B]"
            >
              {categoryPlural}
            </Link>
          </>
        )}
        <span aria-hidden="true" className="text-[#94A3B8]">
          &rsaquo;
        </span>
        <span className="font-medium text-[#00204B]">{event.title}</span>
      </nav>

      {/* Cabecera de la actividad */}
      <header className="mt-6 max-w-[860px]">
        {event.category && (
          <span className="inline-flex items-center rounded-full bg-[#02F4FF] px-4 py-1 text-[13px] font-semibold text-[#061D54]">
            {event.category}
          </span>
        )}

        <h1 className="mt-4 text-[30px] font-bold leading-[1.12] text-[#00204B] sm:text-[38px] lg:text-[46px] lg:leading-[1.1]">
          {event.title}
        </h1>
        <div className="mt-2 h-[5px] w-[42px] rounded-full bg-[#02F4FF]" />

        <p className="mt-4 whitespace-pre-line text-[16px] font-normal leading-[1.6] text-[#2D3748] sm:text-[18px]">
          {event.excerpt}
        </p>

        {/* Meta: Fecha, Duración, Modalidad, Costo */}
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-[14px] text-[#2D3748]">
          {event.eventDate && (
            <span className="inline-flex items-center gap-2">
              <svg className="h-4 w-4 shrink-0 text-[#00204B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="4" width="18" height="18" rx="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
              <span>{event.eventDate}</span>
            </span>
          )}

          {event.duration && (
            <span className="inline-flex items-center gap-2">
              <svg className="h-4 w-4 shrink-0 text-[#00204B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="9" />
                <polyline points="12 7 12 12 15.5 14" />
              </svg>
              <span>{event.duration}</span>
            </span>
          )}

          {event.modality && (
            <span className="inline-flex items-center gap-2">
              <svg className="h-4 w-4 shrink-0 text-[#00204B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="4" width="18" height="12" rx="2" />
                <line x1="2" y1="20" x2="22" y2="20" />
              </svg>
              <span>{event.modality}</span>
            </span>
          )}

          {event.priceLabel && (
            <span className="inline-flex items-center gap-1.5">
              <svg className="h-4 w-4 shrink-0 text-[#00204B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
                <line x1="7" y1="7" x2="7.01" y2="7" />
              </svg>
              <span>{event.priceLabel}</span>
            </span>
          )}
        </div>
      </header>

      {/* Cuerpo principal (2 columnas en Desktop) */}
      <div className="mt-8 grid items-start gap-10 lg:grid-cols-[1fr_320px] xl:grid-cols-[1fr_355px] xl:gap-12">
        {/* Columna Izquierda: Portada + Tabs + Video + Botón Inscribirme */}
        <div className="min-w-0">
          {event.coverImageUrl && (
            <div className="overflow-hidden rounded-[24px] bg-[#061D54] shadow-sm lg:rounded-[32px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={event.coverImageUrl}
                alt={event.title}
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
          )}

          <AcademyDetailTabs
            description={event.description}
            learningsTitle={event.learningsTitle}
            learnings={event.learnings}
            speakerName={event.speakerName}
            speakerRole={event.speakerRole}
            speakerBio={event.speakerBio}
            speakerPhotoUrl={event.speakerPhotoUrl}
          />

          {/* Video embebido (YouTube / Vimeo / MP4) */}
          <RadarVideoPlayer
            videoUrl={event.videoUrl}
            videoTitle={event.videoTitle || event.title}
          />

          {/* Botón Inscribirme ahora: si hay enrollUrl redirige a esa URL; si está vacío abre el modal */}
          <div className="mt-10 flex justify-center">
            {event.enrollUrl?.trim() ? (
              /^https?:\/\//i.test(event.enrollUrl.trim()) ? (
                <a
                  href={event.enrollUrl.trim()}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-[48px] min-w-[235px] items-center justify-center gap-2.5 rounded-full bg-[#02F4FF] px-8 text-[16px] font-semibold text-[#061D54] shadow-md transition hover:brightness-105"
                >
                  <span>{event.enrollButtonText || 'Inscribirme ahora'}</span>
                  <ArrowRightIcon className="h-5 w-5 shrink-0" />
                </a>
              ) : (
                <Link
                  href={event.enrollUrl.trim()}
                  className="inline-flex h-[48px] min-w-[235px] items-center justify-center gap-2.5 rounded-full bg-[#02F4FF] px-8 text-[16px] font-semibold text-[#061D54] shadow-md transition hover:brightness-105"
                >
                  <span>{event.enrollButtonText || 'Inscribirme ahora'}</span>
                  <ArrowRightIcon className="h-5 w-5 shrink-0" />
                </Link>
              )
            ) : (
              <AcademyEnrollTrigger
                buttonText={event.enrollButtonText || 'Inscribirme ahora'}
                eventTitle={event.title}
                category={event.category}
                coverImageUrl={event.coverImageUrl}
                eventDate={event.eventDate}
                startTime={event.startTime}
                duration={event.duration}
                modality={event.modality}
                priceLabel={event.priceLabel}
              />
            )}
          </div>
        </div>

        {/* Columna Derecha: Importante + Otras actividades de la Academia */}
        <aside className="flex flex-col gap-9 lg:sticky lg:top-28">
          {event.importantNote && (
            <div className="rounded-[22px] border border-[#02F4FF] bg-[#F2FEFF] p-6 shadow-[0px_4px_16px_rgba(2,244,255,0.14)] xl:p-7">
              <h2 className="text-center text-[22px] font-bold leading-snug text-[#00204B] xl:text-[24px]">
                {event.importantTitle || 'Importante'}
              </h2>
              <div className="mx-auto mt-2 h-[4px] w-[42px] rounded-full bg-[#02F4FF]" />
              <p className="mt-5 whitespace-pre-line text-[14.5px] font-normal leading-[1.65] text-[#141414] sm:text-[15px]">
                {event.importantNote}
              </p>
            </div>
          )}

          {otherEvents.length > 0 && (
            <div>
              <h2 className="text-[22px] font-bold leading-snug text-[#00204B] xl:text-[24px]">
                Otras actividades de la Academia
              </h2>
              <div className="mt-2 h-[4px] w-[42px] rounded-full bg-[#02F4FF]" />

              <div className="mt-5 divide-y divide-[#02F4FF]/40">
                {otherEvents.map((other) => (
                  <Link
                    key={other.id || other.slug}
                    href={`/academia/${other.slug}`}
                    className="group flex items-center gap-3.5 py-4 first:pt-1"
                  >
                    <div className="h-[64px] w-[96px] shrink-0 overflow-hidden rounded-[12px] bg-[#061D54]">
                      {other.coverImageUrl && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={other.coverImageUrl}
                          alt={other.title}
                          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                        />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="line-clamp-2 text-[14.5px] font-bold leading-snug text-[#00204B] transition group-hover:text-[#0D40BA]">
                        {other.title}
                      </h3>
                      <p className="mt-1 text-[12px] text-[#4A5568]">
                        {other.category} | {other.eventDate}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>
    </article>
  )
}

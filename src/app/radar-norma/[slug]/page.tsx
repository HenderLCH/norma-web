import React from 'react'
import Link from 'next/link'
import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getRadarArticleBySlug, getRadarArticles } from '@/src/datasource/radarPage'
import { generateMetadataObject } from '@/src/components/seo/seoMetadata'
import { RadarVideoPlayer } from './components/radarVideoPlayer'
import { ShareArticleButton } from './components/shareArticleButton'
import { RichTextBlock } from '@/src/components/shared/richTextBlock'

export const dynamic = 'force-dynamic'

interface RadarArticlePageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: RadarArticlePageProps): Promise<Metadata> {
  const { slug } = await params
  const article = await getRadarArticleBySlug(slug)
  if (!article) {
    return { title: 'Artículo no encontrado — Radar NORMA' }
  }
  return generateMetadataObject(article.seo)
}

export default async function RadarArticleDetailPage({ params }: RadarArticlePageProps) {
  const { slug } = await params
  const [article, allArticles] = await Promise.all([
    getRadarArticleBySlug(slug),
    getRadarArticles(),
  ])

  if (!article) {
    notFound()
  }

  const relatedArticles = allArticles.filter((a) => a.slug !== article.slug).slice(0, 3)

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
        <Link href="/radar-norma" className="transition hover:text-[#00204B]">
          Radar NORMA
        </Link>
        {article.category && (
          <>
            <span aria-hidden="true" className="text-[#94A3B8]">
              &rsaquo;
            </span>
            <Link
              href={`/radar-norma?categoria=${encodeURIComponent(article.category)}`}
              className="transition hover:text-[#00204B]"
            >
              {article.category}
            </Link>
          </>
        )}
        <span aria-hidden="true" className="text-[#94A3B8]">
          &rsaquo;
        </span>
        <span className="font-medium text-[#00204B]">{article.title}</span>
      </nav>

      {/* Cabecera del Artículo */}
      <header className="mt-6 max-w-[860px]">
        {article.category && (
          <span className="inline-flex items-center rounded-full bg-[#02F4FF] px-4 py-1 text-[13px] font-semibold text-[#061D54]">
            {article.category}
          </span>
        )}

        <h1 className="mt-4 text-[30px] font-bold leading-[1.12] text-[#00204B] sm:text-[38px] lg:text-[46px] lg:leading-[1.1]">
          {article.title}
        </h1>

        <RichTextBlock
          text={article.excerpt}
          className="mt-4 text-[16px] font-normal leading-[1.6] text-[#2D3748] sm:text-[18px]"
        />

        {/* Meta: Fecha, Tiempo de lectura y Compartir */}
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[14px] text-[#2D3748]">
          <span className="inline-flex items-center gap-2">
            <svg className="h-4 w-4 shrink-0 text-[#00204B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            <span>
              {article.createdAt
                ? new Intl.DateTimeFormat('es-ES', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  }).format(new Date(article.createdAt))
                : ''}
            </span>
          </span>

          <span className="inline-flex items-center gap-2">
            <svg className="h-4 w-4 shrink-0 text-[#00204B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="9" />
              <polyline points="12 7 12 12 15.5 14" />
            </svg>
            <span>{article.readTime}</span>
          </span>

          <span className="hidden h-4 w-px bg-[#02F4FF] sm:inline-block" aria-hidden="true" />

          <ShareArticleButton title={article.title} />
        </div>
      </header>

      {/* Cuerpo principal (2 columnas en Desktop) */}
      <div className="mt-8 grid items-start gap-10 lg:grid-cols-[1fr_320px] xl:grid-cols-[1fr_355px] xl:gap-12">
        {/* Columna Izquierda: Portada + Intro + Principales Aspectos + Video */}
        <div className="min-w-0">
          {article.coverImageUrl && (
            <div className="overflow-hidden rounded-[24px] bg-[#061D54] shadow-sm lg:rounded-[32px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={article.coverImageUrl}
                alt={article.title}
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
          )}

          {article.introContent && (
            <RichTextBlock
              text={article.introContent}
              className="mt-6 text-[16px] font-normal leading-[1.7] text-[#141414] sm:text-[17px]"
            />
          )}

          {/* Principales aspectos + fotografía lateral */}
          {((article.keyAspects && article.keyAspects.length > 0) || article.contentImageUrl) && (
            <section className="mt-10 grid items-center gap-8 md:grid-cols-[1fr_260px] xl:grid-cols-[1fr_310px] xl:gap-10">
              <div>
                <h2 className="text-[26px] font-bold leading-tight text-[#00204B] sm:text-[30px]">
                  {article.aspectsTitle || 'Principales aspectos'}
                </h2>
                <div className="mt-2 h-[4px] w-[42px] rounded-full bg-[#02F4FF]" />

                {article.keyAspects && article.keyAspects.length > 0 && (
                  <ul className="mt-6 space-y-5">
                    {article.keyAspects.map((item, idx) => (
                      <li key={item.id || idx} className="flex items-start gap-3">
                        <span className="mt-0.5 shrink-0">
                          <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none">
                            <circle cx="12" cy="12" r="10.5" stroke="#2D8CFF" strokeWidth="1.5" />
                            <path
                              d="M9 12H15M15 12L12.2 9.2M15 12L12.2 14.8"
                              stroke="#2D8CFF"
                              strokeWidth="1.6"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                        <div className="min-w-0 flex-1 text-[15.5px] leading-[1.6] text-[#141414]">
                          {item.label && (
                            <strong className="mr-1.5 font-bold text-[#00204B]">
                              {item.label}
                            </strong>
                          )}
                          <RichTextBlock
                            text={item.description}
                            className="inline [&_p]:inline [&_p]:m-0"
                          />
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {article.contentImageUrl && (
                <div className="overflow-hidden rounded-[22px] lg:rounded-[28px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={article.contentImageUrl}
                    alt={article.aspectsTitle || article.title}
                    className="h-[260px] w-full object-cover md:h-[320px]"
                  />
                </div>
              )}
            </section>
          )}

          {/* Video antes del Footer */}
          <RadarVideoPlayer
            videoUrl={article.videoUrl}
            videoTitle={article.videoTitle || article.title}
          />
        </div>

        {/* Columna Derecha: Recomendaciones de NORMA + Artículos relacionados */}
        <aside className="flex flex-col gap-9 lg:sticky lg:top-28">
          {article.recommendationText && (
            <div className="rounded-[22px] border border-[#02F4FF] bg-[#F2FEFF] p-6 shadow-[0px_4px_16px_rgba(2,244,255,0.14)] xl:p-7">
              <h2 className="text-center text-[22px] font-bold leading-snug text-[#00204B] xl:text-[24px]">
                {article.recommendationTitle || 'Recomendaciones de NORMA'}
              </h2>
              <div className="mx-auto mt-2 h-[4px] w-[42px] rounded-full bg-[#02F4FF]" />
              <RichTextBlock
                text={article.recommendationText}
                className="mt-5 text-[14.5px] font-normal leading-[1.65] text-[#141414] sm:text-[15px]"
              />
            </div>
          )}

          {relatedArticles.length > 0 && (
            <div>
              <h2 className="text-[22px] font-bold leading-snug text-[#00204B] xl:text-[24px]">
                Artículos relacionados
              </h2>
              <div className="mt-2 h-[4px] w-[42px] rounded-full bg-[#02F4FF]" />

              <div className="mt-5 divide-y divide-[#02F4FF]/40">
                {relatedArticles.map((rel) => (
                  <Link
                    key={rel.id || rel.slug}
                    href={`/radar-norma/${rel.slug}`}
                    className="group flex items-center gap-3.5 py-4 first:pt-1"
                  >
                    <div className="h-[64px] w-[96px] shrink-0 overflow-hidden rounded-[12px] bg-[#061D54]">
                      {(rel.contentImageUrl || rel.coverImageUrl) && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={rel.contentImageUrl || rel.coverImageUrl}
                          alt={rel.title}
                          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                        />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="line-clamp-2 text-[14.5px] font-bold leading-snug text-[#00204B] transition group-hover:text-[#0D40BA]">
                        {rel.title}
                      </h3>
                      <p className="mt-1 text-[12px] text-[#4A5568]">
                        {rel.category} | {rel.readTime}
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

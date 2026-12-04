import React from 'react'
import Link from 'next/link'
import type { RadarArticleDto } from '@/src/models/radarPage'
import { ArrowRightIcon } from '@/src/styles/icons/icons'

interface RadarSectionProps {
  radarTitle: string
  radarSubtitle: string
  radarCtaText: string
  radarCtaUrl: string
  articles: RadarArticleDto[]
}

export function RadarSection({
  radarTitle,
  radarSubtitle,
  radarCtaText,
  radarCtaUrl,
  articles,
}: RadarSectionProps) {
  return (
    <section id="radar" className="mx-auto w-full max-w-[1440px] px-6 py-16 lg:px-[96px]">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
        <div className="max-w-[840px]">
          <h2 className="text-[32px] font-bold leading-[52px] text-[#00204B] sm:text-[40px]">
            {radarTitle}
          </h2>
          <div className="mt-1 h-[5px] w-[40px] rounded-full bg-[#02F4FF]" />
          <p className="mt-4 text-[18px] font-normal leading-[29px] text-[#141414] sm:text-[20px]">
            {radarSubtitle}
          </p>
        </div>

        <Link
          href={radarCtaUrl && radarCtaUrl !== '#radar' ? radarCtaUrl : '/radar-norma'}
          className="inline-flex h-[48px] min-w-[235px] shrink-0 items-center justify-center gap-2.5 rounded-full border border-[#00204B] bg-white px-6 text-[15px] font-semibold whitespace-nowrap text-[#00204B] transition hover:bg-[#00204B] hover:text-white"
        >
          <span>{radarCtaText}</span>
          <ArrowRightIcon className="h-4 w-4 shrink-0" />
        </Link>
      </div>

      <div className="mt-12 grid justify-items-center gap-8 md:grid-cols-3">
        {articles?.map((article) => (
          <article
            key={article.id || article.slug}
            className="group relative flex min-h-[398px] w-full max-w-[371px] flex-col justify-between overflow-hidden rounded-[20px] bg-white shadow-[0px_4px_4px_0px_#C5C5C5] transition-shadow duration-300 hover:shadow-[0px_12px_24px_0px_rgba(0,32,75,0.16)]"
          >
            <div>
              <Link
                href={`/radar-norma/${article.slug}`}
                className="relative block h-[197px] w-full overflow-hidden rounded-t-[15px] bg-[#061D54]"
              >
                {article.coverImageUrl && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={article.coverImageUrl}
                    alt={article.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                )}
              </Link>

              <div className="px-5 pt-4">
                <Link href={`/radar-norma/${article.slug}`}>
                  <h3 className="line-clamp-2 text-[21px] font-bold leading-[27px] text-[#00204B] transition group-hover:text-[#0D40BA]">
                    {article.title}
                  </h3>
                </Link>
                <p className="mt-3 line-clamp-3 text-[14px] font-normal leading-[21px] text-[#141414]">
                  {article.excerpt}
                </p>
              </div>
            </div>

            <div className="px-5 pt-4 pb-4">
              <Link
                href={`/radar-norma/${article.slug}`}
                className="inline-flex items-center gap-2 text-[16px] font-medium text-[#006AE8] underline"
              >
                <span>Leer más</span>
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

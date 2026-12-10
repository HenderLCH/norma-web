'use client'

import React, { useRef, useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import { LandingPageDto } from '@/src/models/landingPage'
import { ArrowRightCircleIcon, ArrowRightIcon } from '@/src/styles/icons/icons'
import { ChatActionLink } from '@/src/components/shared/chatActionLink'
import { RichTextBlock } from '@/src/components/shared/richTextBlock'

export function SolutionsSection({
  solutionsTitle,
  solutionsSubtitle,
  solutionsCards,
  advisoryTitleLine1,
  advisoryTitlePrefix,
  advisoryTitleHighlight,
  advisoryBullets,
  advisoryCtaText,
  advisoryCtaUrl,
  advisoryImageUrl,
  advisoryWaveUrl,
  advisoryWatermarkUrl,
  advisoryCheckIconUrl,
}: LandingPageDto) {
  const sliderRef = useRef<HTMLDivElement | null>(null)
  const [activeSlide, setActiveSlide] = useState(0)
  const totalSlides = solutionsCards?.length || 0

  const handleSliderScroll = useCallback(() => {
    const el = sliderRef.current
    if (!el || totalSlides === 0) return
    const firstCard = el.querySelector<HTMLElement>('[data-solution-card]')
    if (!firstCard) return

    const cardWidth = firstCard.offsetWidth + 24 // gap-6 = 24px
    const idx = Math.round(el.scrollLeft / cardWidth)
    setActiveSlide(Math.max(0, Math.min(totalSlides - 1, idx)))
  }, [totalSlides])

  useEffect(() => {
    const el = sliderRef.current
    if (!el) return
    el.addEventListener('scroll', handleSliderScroll, { passive: true })
    return () => el.removeEventListener('scroll', handleSliderScroll)
  }, [handleSliderScroll])

  const scrollToSlide = (targetIdx: number) => {
    const el = sliderRef.current
    if (!el || totalSlides === 0) return
    const clampedIdx = Math.max(0, Math.min(totalSlides - 1, targetIdx))
    const cards = el.querySelectorAll<HTMLElement>('[data-solution-card]')
    const targetCard = cards[clampedIdx]
    if (targetCard) {
      el.scrollTo({
        left: targetCard.offsetLeft - el.offsetLeft,
        behavior: 'smooth',
      })
      setActiveSlide(clampedIdx)
    }
  }

  return (
    <>
      <section id="servicios" className="relative mx-auto w-full max-w-[1440px] px-6 py-20 lg:px-10 xl:px-[96px]">
        <div className="text-center">
          <div className="inline-block text-left">
            <h2 className="text-[32px] font-bold leading-[52px] text-[#00204B] sm:text-[40px]">
              {solutionsTitle}
            </h2>
            <div className="mt-1 h-[5px] w-[40px] rounded-full bg-[#02F4FF]" />
          </div>
          <p className="mx-auto mt-4 max-w-[823px] text-center text-[18px] font-normal leading-[29px] text-[#141414] sm:text-[20px]">
            {solutionsSubtitle}
          </p>
        </div>

        {/* Vista Mobile (< md): Slider táctil (swipe con el dedo) + flechas laterales y tamaño igual a Radar (371x398) */}
        <div className="relative mt-10 md:hidden">
          <div
            ref={sliderRef}
            className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {solutionsCards?.map((card, idx) => (
              <Link
                key={idx}
                href={card.href || '/servicios'}
                data-solution-card
                className="group relative flex h-[398px] w-full max-w-[371px] shrink-0 snap-center flex-col justify-between overflow-hidden rounded-[20px] bg-white shadow-[0px_4px_4px_0px_#C5C5C5] transition-shadow duration-300"
              >
                <div>
                  <div className="h-[197px] w-full overflow-hidden rounded-t-[15px]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={card.imageUrl}
                      alt={card.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="px-5 pt-4">
                    <h3 className="text-[22px] font-bold leading-[28px] text-[#061D54]">
                      {card.title}
                    </h3>
                    <div className="mt-1.5 h-[5px] w-[40px] rounded-full bg-[#02F4FF]" />
                    <RichTextBlock
                      text={card.description}
                      className="mt-3 text-[14px] font-normal leading-[21px] text-[#141414]"
                    />
                  </div>
                </div>

                <div className="flex justify-end px-5 pb-4">
                  <span aria-hidden="true">
                    <ArrowRightCircleIcon />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* Controles del Slider en Mobile: Flecha Izquierda + Indicadores + Flecha Derecha */}
          {totalSlides > 1 && (
            <div className="mt-4 flex items-center justify-center gap-5">
              <button
                type="button"
                onClick={() => scrollToSlide(activeSlide - 1)}
                disabled={activeSlide === 0}
                aria-label="Tarjeta anterior"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#00204B]/20 bg-white text-[#00204B] shadow-sm transition hover:bg-[#00204B] hover:text-white disabled:cursor-not-allowed disabled:opacity-35"
              >
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>

              <div className="flex items-center gap-2">
                {solutionsCards?.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => scrollToSlide(idx)}
                    aria-label={`Ir a tarjeta ${idx + 1}`}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      activeSlide === idx
                        ? 'w-7 bg-[#006AE8]'
                        : 'w-2.5 bg-[#00204B]/25'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => scrollToSlide(activeSlide + 1)}
                disabled={activeSlide === totalSlides - 1}
                aria-label="Siguiente tarjeta"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#00204B]/20 bg-white text-[#00204B] shadow-sm transition hover:bg-[#00204B] hover:text-white disabled:cursor-not-allowed disabled:opacity-35"
              >
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </div>
          )}
        </div>

        {/* Vista Tablet / Desktop (md+): Grid de 3 columnas con tamaño consistente con Radar (371x398) */}
        <div className="mt-12 hidden justify-items-center gap-8 md:grid md:grid-cols-3">
          {solutionsCards?.map((card, idx) => (
            <Link
              key={idx}
              href={card.href || '/servicios'}
              className="group relative flex h-[398px] w-full max-w-[371px] flex-col justify-between overflow-hidden rounded-[20px] bg-white shadow-[0px_4px_4px_0px_#C5C5C5] transition-shadow duration-300 hover:shadow-[0px_12px_24px_0px_rgba(0,32,75,0.16)]"
            >
              <div>
                <div className="h-[197px] w-full overflow-hidden rounded-t-[15px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={card.imageUrl}
                    alt={card.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="px-5 pt-4">
                  <h3 className="text-[22px] font-bold leading-[28px] text-[#061D54]">
                    {card.title}
                  </h3>
                  <div className="mt-1.5 h-[5px] w-[40px] rounded-full bg-[#02F4FF]" />
                  <RichTextBlock
                    text={card.description}
                    className="mt-3 text-[14px] font-normal leading-[21px] text-[#141414]"
                  />
                </div>
              </div>

              <div className="flex justify-end px-5 pb-4">
                <span aria-hidden="true">
                  <ArrowRightCircleIcon />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section id="asesoria" className="mx-auto w-full max-w-[1440px] px-0 py-0 lg:px-10 lg:py-8 xl:px-[78px]">
        <div className="relative mx-auto h-auto min-h-[444px] w-full max-w-[1283px] overflow-hidden rounded-none bg-[#093594] lg:h-[444px] lg:rounded-[50px]">
          <div className="pointer-events-none absolute top-0 right-0 hidden h-[444px] w-[55%] bg-gradient-to-l from-[#00204B] to-[#093594] lg:block" />

          {advisoryWatermarkUrl && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={advisoryWatermarkUrl}
              alt=""
              className="pointer-events-none absolute top-[214px] right-[-15px] hidden h-[309px] w-[325px] object-contain opacity-20 lg:block"
            />
          )}

          <div className="relative h-[320px] w-full overflow-hidden lg:absolute lg:top-0 lg:left-0 lg:h-[444px] lg:w-[50%] lg:[clip-path:url(#asesoria-photo-clip)] xl:w-[645px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={advisoryImageUrl}
              alt={advisoryTitleLine1}
              className="h-full w-full object-cover object-center"
            />
          </div>

          {advisoryWaveUrl && (
            <div className="pointer-events-none absolute top-[-338px] left-[33%] z-10 hidden h-[849.8px] w-[253.8px] items-center justify-center lg:flex xl:left-[436px]">
              <div className="flex-none rotate-[-93.29deg]">
                <div className="relative h-[205.95px] w-[839.36px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={advisoryWaveUrl}
                    alt=""
                    className="absolute inset-0 h-full w-full max-w-none object-cover"
                  />
                </div>
              </div>
            </div>
          )}

          <svg width="0" height="0" className="absolute">
            <defs>
              <clipPath id="asesoria-photo-clip" clipPathUnits="objectBoundingBox">
                <path d="M 0,0 L 0.90,0 C 1.03,0.38 1.01,0.72 0.89,1 L 0,1 Z" />
              </clipPath>
            </defs>
          </svg>

          <div className="relative z-20 flex flex-col justify-center px-8 py-10 lg:absolute lg:top-0 lg:left-[53%] lg:h-full lg:w-[45%] lg:px-4 lg:py-0 xl:left-[690px] xl:w-[560px] xl:px-0">
            <h2 className="text-[32px] font-bold leading-[1.08] text-white sm:text-[38px] xl:text-[48px] xl:leading-[52px]">
              <span className="block">{advisoryTitleLine1}</span>
              <span className="block">
                {advisoryTitlePrefix}{' '}
                <span className="text-[#02F4FF]">{advisoryTitleHighlight}</span>
              </span>
            </h2>
            <div className="mt-2 h-[5px] w-[40px] rounded-full bg-[#02F4FF]" />

            <ul className="mt-6 space-y-4">
              {advisoryBullets?.map((b, i) => (
                <li key={i} className="flex items-center gap-3.5 text-[16px] font-medium text-white xl:gap-4 xl:text-[20px]">
                  {advisoryCheckIconUrl && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={advisoryCheckIconUrl}
                      alt=""
                      className="h-[28px] w-[28px] shrink-0 xl:h-[31px] xl:w-[31px]"
                    />
                  )}
                  <span>{b.text}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <ChatActionLink
                href={advisoryCtaUrl}
                label={advisoryCtaText}
                className="inline-flex h-[48px] min-w-[235px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#02F4FF] px-6 text-[16px] font-semibold whitespace-nowrap text-[#061D54] shadow-lg transition hover:brightness-105"
              >
                <span>{advisoryCtaText}</span>
                <ArrowRightIcon className="h-5 w-5 shrink-0" />
              </ChatActionLink>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

'use client'

import React, { useRef, useState, useEffect, useCallback } from 'react'
import { ProfileSupportAreaDto } from '@/src/models/profilePage'
import { RichTextBlock } from '@/src/components/shared/richTextBlock'

interface SupportAreasSectionProps {
  title: string
  subtitle?: string
  areas: ProfileSupportAreaDto[]
}

export function SupportAreasSection({ title, subtitle, areas }: SupportAreasSectionProps) {
  const list = areas || []
  const count = list.length
  const isThreeOrLess = count <= 3
  const isDesktopSlider = count >= 5

  const sliderRef = useRef<HTMLDivElement | null>(null)
  const [activeSlide, setActiveSlide] = useState(0)

  const handleSliderScroll = useCallback(() => {
    const el = sliderRef.current
    if (!el || count === 0) return
    const firstCard = el.querySelector<HTMLElement>('[data-area-card]')
    if (!firstCard) return

    const gap = 24
    const step = firstCard.offsetWidth + gap
    if (step <= 0) return
    const idx = Math.round(el.scrollLeft / step)
    setActiveSlide(Math.max(0, Math.min(count - 1, idx)))
  }, [count])

  useEffect(() => {
    const el = sliderRef.current
    if (!el) return
    el.addEventListener('scroll', handleSliderScroll, { passive: true })
    return () => el.removeEventListener('scroll', handleSliderScroll)
  }, [handleSliderScroll])

  const scrollToSlide = (targetIdx: number) => {
    const el = sliderRef.current
    if (!el || count === 0) return
    const clampedIdx = Math.max(0, Math.min(count - 1, targetIdx))
    const cards = el.querySelectorAll<HTMLElement>('[data-area-card]')
    const targetCard = cards[clampedIdx]
    if (targetCard) {
      el.scrollTo({
        left: targetCard.offsetLeft - el.offsetLeft,
        behavior: 'smooth',
      })
      setActiveSlide(clampedIdx)
    }
  }

  const renderCardContent = (area: ProfileSupportAreaDto) => (
    <>
      <div
        className={`shrink-0 ${
          isThreeOrLess
            ? 'h-[88px] w-[88px] xl:h-[104px] xl:w-[104px]'
            : 'h-[72px] w-[72px] xl:h-[88px] xl:w-[88px]'
        }`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={area.iconUrl}
          alt={area.title}
          className="h-full w-full object-contain"
        />
      </div>

      <div className="min-w-0 flex-1 text-center">
        <h3
          className={`font-bold leading-[1.2] text-[#061D54] ${
            isThreeOrLess ? 'text-[19px] xl:text-[22px]' : 'text-[15px] xl:text-[16px]'
          }`}
        >
          {area.title}
        </h3>
        <RichTextBlock
          text={area.description}
          className={`mt-2 font-normal text-[#061D54] ${
            isThreeOrLess ? 'text-[14px] leading-[20px]' : 'text-[12px] leading-[18px]'
          }`}
        />
      </div>
    </>
  )

  const cardBaseClass =
    'flex min-h-[150px] items-center gap-3.5 rounded-[20px] border border-[#02F4FF] bg-white px-4 py-4 shadow-[0px_4px_4px_0px_#C4C4C4] transition-shadow duration-300 hover:shadow-[0px_10px_20px_0px_rgba(2,244,255,0.2)] xl:gap-4 xl:px-5'

  // Cuando hay <= 3 tarjetas: slider en < md, grid 1 línea en md+.
  // Cuando hay 4 tarjetas: slider en < lg, grid 1 línea (4 columnas) en lg+.
  // Cuando hay >= 5 tarjetas: slider siempre (1 sola línea en mobile, tablet y desktop).
  const sliderWrapperVisibility = isDesktopSlider
    ? 'block'
    : isThreeOrLess
      ? 'md:hidden'
      : 'lg:hidden'

  const gridVisibility = isDesktopSlider
    ? 'hidden'
    : isThreeOrLess
      ? 'hidden md:grid md:grid-cols-3'
      : 'hidden lg:grid lg:grid-cols-4'

  return (
    <section className="mx-auto w-full max-w-[1440px] px-6 py-12 lg:px-12 xl:px-[88px]">
      <div>
        <h2 className="text-[32px] font-bold leading-tight text-[#061D54] sm:text-[42px] xl:text-[50px] xl:leading-[56px]">
          {title}
        </h2>
        <div className="mt-2 h-[5px] w-[40px] rounded-full bg-[#02F4FF]" />
        {subtitle && (
          <p className="mt-3 max-w-[920px] text-[17px] font-normal leading-[28px] text-[#141414] sm:text-[19px]">
            {subtitle}
          </p>
        )}
      </div>

      {/* Slider (Mobile siempre; Tablet si >= 4; Desktop si >= 5) */}
      <div className={`relative mt-10 ${sliderWrapperVisibility}`}>
        <div
          ref={sliderRef}
          className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-3 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {list.map((area, idx) => (
            <div
              key={idx}
              data-area-card
              className={`${cardBaseClass} w-full shrink-0 snap-start ${
                isDesktopSlider
                  ? 'sm:w-[calc((100%-24px)/2)] lg:w-[calc((100%-72px)/4)]'
                  : 'sm:w-[calc((100%-24px)/2)]'
              }`}
            >
              {renderCardContent(area)}
            </div>
          ))}
        </div>

        {count > 1 && (
          <div className="mt-4 flex items-center justify-center gap-5">
            <button
              type="button"
              onClick={() => scrollToSlide(activeSlide - 1)}
              disabled={activeSlide === 0}
              aria-label="Tarjeta anterior"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#00204B]/20 bg-white text-[#00204B] shadow-sm transition hover:bg-[#00204B] hover:text-white disabled:cursor-not-allowed disabled:opacity-35"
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
              {list.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => scrollToSlide(idx)}
                  aria-label={`Ir a tarjeta ${idx + 1}`}
                  className={`h-2.5 cursor-pointer rounded-full transition-all duration-300 ${
                    activeSlide === idx ? 'w-7 bg-[#006AE8]' : 'w-2.5 bg-[#00204B]/25'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => scrollToSlide(activeSlide + 1)}
              disabled={activeSlide === count - 1}
              aria-label="Siguiente tarjeta"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#00204B]/20 bg-white text-[#00204B] shadow-sm transition hover:bg-[#00204B] hover:text-white disabled:cursor-not-allowed disabled:opacity-35"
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

      {/* Grid de 1 sola línea (cuando hay <= 4 tarjetas en pantalla grande) */}
      <div className={`mt-10 gap-5 xl:gap-6 ${gridVisibility}`}>
        {list.map((area, idx) => (
          <div key={idx} className={`${cardBaseClass} w-full`}>
            {renderCardContent(area)}
          </div>
        ))}
      </div>
    </section>
  )
}

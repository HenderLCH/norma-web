'use client'

import React, { useRef, useState, useEffect, useCallback } from 'react'
import { AboutAreaDto } from '@/src/models/aboutPage'
import { RichTextBlock } from '@/src/components/shared/richTextBlock'

interface SpecialtyAreasGridProps {
  title: string
  areas: AboutAreaDto[]
}

export function SpecialtyAreasGrid({ title, areas }: SpecialtyAreasGridProps) {
  const list = areas || []
  const totalSlides = list.length

  const sliderRef = useRef<HTMLDivElement | null>(null)
  const [activeSlide, setActiveSlide] = useState(0)

  const handleSliderScroll = useCallback(() => {
    const el = sliderRef.current
    if (!el || totalSlides === 0) return
    const firstCard = el.querySelector<HTMLElement>('[data-specialty-card]')
    if (!firstCard) return

    const cardWidth = firstCard.offsetWidth + 20 // gap-5 = 20px
    if (cardWidth <= 0) return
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
    const cards = el.querySelectorAll<HTMLElement>('[data-specialty-card]')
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
    <section className="mx-auto w-full max-w-[1440px] px-6 py-12 lg:px-12 xl:px-[80px]">
      <div className="text-center">
        <div className="inline-block text-left">
          <h2 className="text-[30px] font-bold leading-tight text-[#061D54] sm:text-[40px] sm:leading-[52px]">
            {title}
          </h2>
          <div className="mt-1 h-[5px] w-[40px] rounded-full bg-[#02F4FF]" />
        </div>
      </div>

      {/* Vista Mobile (< md): Slider táctil + flechas laterales e indicadores */}
      <div className="relative mt-10 md:hidden">
        <div
          ref={sliderRef}
          className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {list.map((area, idx) => (
            <div
              key={idx}
              data-specialty-card
              className="flex min-h-[150px] w-full max-w-[340px] shrink-0 snap-center items-center gap-3 rounded-[20px] border border-[#02F4FF] bg-white px-4 py-4 shadow-[0px_4px_4px_0px_#C4C4C4]"
            >
              <div className="h-[88px] w-[88px] shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={area.iconUrl}
                  alt={area.title}
                  className="h-full w-full object-contain"
                />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="text-[15px] font-bold leading-[1.2] text-[#061D54]">
                  {area.title}
                </h3>
                <RichTextBlock
                  text={area.description}
                  className="mt-2 text-justify text-[12px] font-normal leading-[18px] text-[#061D54]"
                />
              </div>
            </div>
          ))}
        </div>

        {totalSlides > 1 && (
          <div className="mt-3 flex items-center justify-center gap-5">
            <button
              type="button"
              onClick={() => scrollToSlide(activeSlide - 1)}
              disabled={activeSlide === 0}
              aria-label="Área anterior"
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
              {list.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => scrollToSlide(idx)}
                  aria-label={`Ir a área ${idx + 1}`}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    activeSlide === idx ? 'w-7 bg-[#006AE8]' : 'w-2.5 bg-[#00204B]/25'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => scrollToSlide(activeSlide + 1)}
              disabled={activeSlide === totalSlides - 1}
              aria-label="Siguiente área"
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

      {/* Vista Tablet / Desktop (md+) */}
      <div className="mt-10 hidden justify-items-center gap-5 md:grid md:grid-cols-2 xl:grid-cols-4">
        {list.map((area, idx) => (
          <div
            key={idx}
            className="flex min-h-[150px] w-full max-w-[340px] items-center gap-3 rounded-[20px] border border-[#02F4FF] bg-white px-4 py-4 shadow-[0px_4px_4px_0px_#C4C4C4] transition-shadow duration-300 hover:shadow-[0px_10px_20px_0px_rgba(2,244,255,0.2)]"
          >
            <div className="h-[88px] w-[88px] shrink-0 xl:h-[96px] xl:w-[96px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={area.iconUrl}
                alt={area.title}
                className="h-full w-full object-contain"
              />
            </div>

            <div className="min-w-0 flex-1">
              <h3 className="text-[15px] font-bold leading-[1.2] text-[#061D54] xl:text-[16px]">
                {area.title}
              </h3>
              <RichTextBlock
                text={area.description}
                className="mt-2 text-justify text-[12px] font-normal leading-[18px] text-[#061D54]"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

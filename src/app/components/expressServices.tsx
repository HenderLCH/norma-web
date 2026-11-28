import React from 'react'
import { LandingPageDto } from '@/src/models/landingPage'
import { ArrowRightIcon } from '@/src/styles/icons/icons'

export function ExpressServicesSection({
  expressTitle,
  expressSubtitle,
  expressCtaText,
  expressCtaUrl,
  expressCards,
}: LandingPageDto) {
  return (
    <section id="servicios-expres" className="mx-auto w-full max-w-[1440px] px-6 py-20 lg:px-[96px]">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
        <div className="max-w-[840px]">
          <h2 className="text-[32px] font-bold leading-[52px] text-[#00204B] sm:text-[40px]">
            {expressTitle}
          </h2>
          <div className="mt-1 h-[5px] w-[40px] rounded-full bg-[#02F4FF]" />
          <p className="mt-4 text-[18px] font-normal leading-[29px] text-[#141414] sm:text-[19px]">
            {expressSubtitle}
          </p>
        </div>

        <a
          href={expressCtaUrl}
          className="inline-flex h-[48px] min-w-[235px] shrink-0 items-center justify-center gap-2.5 rounded-full border border-[#00204B] bg-white px-6 text-[16px] font-semibold whitespace-nowrap text-[#00204B] transition hover:bg-[#00204B] hover:text-white"
        >
          <span>{expressCtaText}</span>
          <ArrowRightIcon className="h-4 w-4 shrink-0" />
        </a>
      </div>

      <div className="mt-12 grid justify-items-center gap-6 lg:grid-cols-3">
        {expressCards?.map((card, idx) => (
          <div
            key={idx}
            className="flex min-h-[130px] w-full max-w-[403px] items-center gap-3 rounded-[20px] border border-[#02F4FF] bg-white px-4 py-3 shadow-[0px_4px_4px_0px_#C4C4C4] transition-shadow duration-300 hover:shadow-[0px_10px_20px_0px_rgba(2,244,255,0.2)]"
          >
            <div className="h-[112px] w-[123px] shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={card.iconUrl}
                alt={card.title}
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <h3 className="text-[22px] font-bold leading-tight text-[#00204B]">
                {card.title}
              </h3>
              <div className="mt-1 h-[5px] w-[40px] rounded-[2px] bg-[#02F4FF]" />
              <p className="mt-2 text-[14px] font-normal leading-[21px] text-[#141414]">
                {card.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

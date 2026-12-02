import React from 'react'
import { LandingPageDto } from '@/src/models/landingPage'

export function WhyNormaSection({
  whyTitle,
  whySubtitle,
  pillars,
  midBannerHighlight,
  midBannerTitle,
  midBannerSubtitle,
  midBannerWatermarkUrl,
  midBannerLeftWaveUrl,
  midBannerRightWaveUrl,
}: LandingPageDto) {
  return (
    <>
      <section id="conocenos" className="relative mx-auto w-full max-w-[1440px] px-6 pt-12 pb-16 lg:px-[71px]">
        <div className="relative flex flex-col items-center">
          <div className="text-center">
            <div className="inline-block text-left">
              <h2 className="text-[32px] font-bold leading-[52px] text-[#00204B] sm:text-[40px]">
                {whyTitle}
              </h2>
              <div className="mt-1 h-[5px] w-[40px] rounded-full bg-[#02F4FF]" />
            </div>
            <p className="mx-auto mt-4 max-w-[823px] text-center text-[18px] font-normal leading-[29px] text-[#141414] sm:text-[19px]">
              {whySubtitle}
            </p>
          </div>
        </div>

        <div className="mt-14 grid justify-items-center gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pillars?.map((item, idx) => (
            <div
              key={idx}
              className="flex min-h-[291px] w-full max-w-[301px] flex-col rounded-[20px] border border-[#02F4FF] bg-white px-5 pt-5 pb-6 shadow-[0px_4px_4px_0px_#C4C4C4] transition-shadow duration-300 hover:shadow-[0px_10px_20px_0px_rgba(2,244,255,0.2)]"
            >
              <div className="mx-auto flex h-[96px] w-[99px] items-center justify-center rounded-full bg-gradient-to-b from-[#EBF4FF] via-[#F6FAFF] to-[#EBF4FF]/90 p-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.iconUrl}
                  alt={item.title}
                  className="h-[74px] w-[74px] object-contain"
                />
              </div>
              <h3 className="mt-5 text-[21px] font-bold leading-[26px] text-[#00204B] xl:text-[22px]">
                {item.title}
              </h3>
              <div className="mt-2 h-[5px] w-[40px] rounded-full bg-[#02F4FF]" />
              <p className="mt-4 text-justify text-[14px] font-normal leading-[26px] text-[#141414] xl:leading-[29px]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1440px] px-6 lg:px-[70px]">
        <div className="relative flex min-h-[157px] flex-col items-center justify-center overflow-hidden rounded-[20px] bg-gradient-to-t from-[#00204B] to-[#004CB1] px-8 py-8 text-center">
          {midBannerWatermarkUrl && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={midBannerWatermarkUrl}
              alt=""
              className="pointer-events-none absolute top-[11px] left-[-33px] h-[203px] w-[213px] object-contain opacity-20"
            />
          )}
          {midBannerLeftWaveUrl && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={midBannerLeftWaveUrl}
              alt=""
              className="pointer-events-none absolute -top-24 -left-20 h-[260px] w-[420px] rotate-[-26deg] object-contain opacity-80"
            />
          )}
          {midBannerRightWaveUrl && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={midBannerRightWaveUrl}
              alt=""
              className="pointer-events-none absolute -right-20 -bottom-24 h-[260px] w-[420px] rotate-[-26deg] object-contain opacity-80"
            />
          )}

          <h2 className="relative z-10 text-[28px] font-bold leading-tight sm:text-[40px] sm:leading-[52px]">
            <span className="text-[#02F4FF]">{midBannerHighlight}</span>{' '}
            <span className="text-white">{midBannerTitle}</span>
          </h2>
          <p className="relative z-10 mt-2 max-w-[976px] text-[16px] font-normal leading-[29px] text-white sm:text-[20px]">
            {midBannerSubtitle}
          </p>
        </div>
      </section>
    </>
  )
}

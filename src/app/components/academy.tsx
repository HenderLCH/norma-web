import React from 'react'
import Link from 'next/link'
import { LandingPageDto } from '@/src/models/landingPage'
import { ArrowRightIcon } from '@/src/styles/icons/icons'

export function AcademySection({
  academyTitleStart,
  academyTitleHighlight,
  academyTitleEnd,
  academyDescription,
  academyCtaText,
  academyCtaUrl,
  academyImageUrl,
  academyWaveUrl,
}: LandingPageDto) {
  return (
    <section id="academia" className="relative w-full overflow-hidden bg-[#00204B]">
      <div className="relative mx-auto h-auto min-h-[508px] w-full max-w-[1440px] overflow-hidden bg-[#093594] lg:h-[508px]">
        <div
          className="pointer-events-none absolute top-[-4px] left-0 hidden h-[516px] w-[55%] lg:block xl:w-[763px]"
          style={{
            background: 'linear-gradient(90deg, #00204b 0%, #093594 74.036%)',
          }}
        />

        <div className="relative h-[340px] w-full overflow-hidden lg:absolute lg:top-[-4px] lg:right-0 lg:h-[512px] lg:w-[58%] lg:[clip-path:url(#academia-photo-clip)] xl:left-[569px] xl:w-[892px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={academyImageUrl}
            alt={academyTitleStart}
            className="h-full w-full object-cover object-center lg:absolute lg:top-[-2.93%] lg:left-[1.46%] lg:h-[114.95%] lg:w-[97.04%] lg:max-w-none"
          />
        </div>

        <svg width="0" height="0" className="absolute">
          <defs>
            <clipPath id="academia-photo-clip" clipPathUnits="objectBoundingBox">
              <path d="M 0.145,0 L 1,0 L 1,1 L 0.165,1 C 0.02,0.72 0.01,0.36 0.145,0 Z" />
            </clipPath>
          </defs>
        </svg>

        {academyWaveUrl && (
          <div
            className="pointer-events-none absolute top-[-326px] left-[38%] z-10 hidden h-[849.8px] w-[253.8px] items-center justify-center lg:flex xl:left-[549px]"
            style={{ transform: 'scaleX(-1)' }}
          >
            <div className="flex-none rotate-[-93.29deg]">
              <div className="relative h-[205.95px] w-[839.36px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={academyWaveUrl}
                  alt=""
                  className="absolute inset-0 h-full w-full max-w-none object-cover"
                />
              </div>
            </div>
          </div>
        )}

        <div className="relative z-20 flex flex-col justify-center bg-gradient-to-r from-[#00204B] to-[#093594] px-6 py-12 lg:absolute lg:top-0 lg:left-10 lg:h-full lg:w-[44%] lg:bg-none lg:px-0 lg:py-0 xl:left-[89px] xl:w-[530px]">
          <h2 className="text-[32px] font-bold leading-[1.08] text-white sm:text-[38px] xl:text-[48px] xl:leading-[52px]">
            {academyTitleStart?.includes(',') ? (
              <>
                <span className="block">{academyTitleStart.split(',')[0]},</span>
                <span className="block">
                  {academyTitleStart.split(',').slice(1).join(',').trim()}{' '}
                  <span className="text-[#02F4FF]">{academyTitleHighlight}</span>
                </span>
              </>
            ) : (
              <span className="block">
                {academyTitleStart}{' '}
                <span className="text-[#02F4FF]">{academyTitleHighlight}</span>
              </span>
            )}
            <span className="block">{academyTitleEnd}</span>
          </h2>

          <div className="mt-[10px] h-[5px] w-[40px] rounded-full bg-[#02F4FF]" />

          <p className="mt-[28px] max-w-[495px] text-[16px] font-medium leading-[27px] text-white xl:text-[19px] xl:leading-[29px]">
            {academyDescription}
          </p>

          <div className="mt-9 xl:mt-[47px]">
            <Link
              href={academyCtaUrl && academyCtaUrl !== '#academia' ? academyCtaUrl : '/academia'}
              className="inline-flex h-[48px] w-[235px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#02F4FF] px-6 text-[16px] font-semibold whitespace-nowrap text-[#061D54] shadow-lg transition hover:brightness-105"
            >
              <span>{academyCtaText}</span>
              <ArrowRightIcon className="h-5 w-5 shrink-0" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

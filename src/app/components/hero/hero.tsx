import React from 'react'
import { LandingPageDto } from '@/src/models/landingPage'
import { ArrowRightIcon } from '@/src/styles/icons/icons'

export function HeroSection({
  heroTitleLine1,
  heroTitleHighlight,
  heroSubtitle,
  primaryCtaText,
  primaryCtaUrl,
  heroImageUrl,
  heroWaveUrl,
}: LandingPageDto) {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-l from-[#0d40ba] via-[#061d54] via-[52.88%] to-[#061d54]">
      <div className="relative mx-auto min-h-[515px] max-w-[1440px]">
        <div className="pointer-events-none absolute top-[92px] left-[654px] z-10 hidden h-[484px] w-[263px] lg:block">
          <div className="absolute top-[221px] left-0 h-[263px] w-[78.8px] rounded-[100px] bg-gradient-to-r from-[#02F4FF]/5 to-[#30E1EB]/15" />
          <div className="absolute top-[105px] left-[92px] h-[379px] w-[78.1px] rounded-[100px] bg-gradient-to-r from-[#02F4FF]/5 to-[#30E1EB]/15" />
          <div className="absolute top-0 left-[184px] h-[484px] w-[78.6px] rounded-[100px] bg-gradient-to-r from-[#02F4FF]/5 to-[#30E1EB]/15" />
        </div>

        <div className="pointer-events-none absolute top-[35px] left-[-306px] z-10 flex h-[693px] w-[1982px] items-center justify-center">
          <div className="flex-none rotate-[-6.51deg]">
            <div className="relative h-[476px] w-[1940px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={heroWaveUrl}
                alt=""
                className="absolute inset-0 h-full w-full max-w-none object-cover"
              />
            </div>
          </div>
        </div>

        <div className="relative z-20 px-6 pt-10 pb-12 lg:w-[761px] lg:px-0 lg:pt-[56px] lg:pb-0 lg:pl-[70px]">
          <h1 className="max-w-[761px] text-[36px] font-bold leading-[1.12] text-white sm:text-[48px] sm:leading-[54px]">
            {heroTitleLine1}{' '}
            <span className="text-[#02F4FF]">{heroTitleHighlight}</span>
          </h1>

          <div className="mt-[10px] h-[5px] w-[40px] rounded-full bg-[#02F4FF]" />

          <p className="mt-[34px] max-w-[621px] text-[18px] font-normal leading-[29px] text-white sm:text-[19px]">
            {heroSubtitle}
          </p>

          <div className="mt-[54px]">
            <a
              href={primaryCtaUrl}
              className="inline-flex h-[48px] min-w-[235px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#02F4FF] px-6 text-[16px] font-semibold whitespace-nowrap text-[#061D54] shadow-lg transition hover:brightness-105"
            >
              <span>{primaryCtaText}</span>
              <ArrowRightIcon className="h-5 w-5 shrink-0" />
            </a>
          </div>
        </div>

        <div className="relative z-20 mx-auto h-[420px] w-full max-w-[632px] lg:absolute lg:top-[17px] lg:left-[742px] lg:mx-0 lg:h-[510px] lg:w-[632px]">
          <div className="relative h-full w-full overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={heroImageUrl}
              alt={heroTitleLine1}
              className="h-full w-full object-cover object-top lg:absolute lg:top-0 lg:left-[-7.47%] lg:h-full lg:w-[107.54%] lg:max-w-none"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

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
    <section
      id="inicio"
      className="relative w-full overflow-hidden bg-gradient-to-l from-[#0d40ba] via-[#061d54] via-[52.88%] to-[#061d54]"
    >
      <div className="relative mx-auto flex min-h-[515px] max-w-[1440px] flex-col lg:flex-row lg:items-end lg:justify-between">
        <div className="pointer-events-none absolute top-[92px] left-[45%] z-10 hidden h-[484px] w-[263px] lg:block xl:left-[654px]">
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

        <div className="relative z-20 px-6 pt-10 pb-8 lg:w-[55%] lg:self-center lg:py-12 lg:pl-10 lg:pr-4 xl:w-[761px] xl:pt-[56px] xl:pb-12 xl:pl-[70px]">
          <h1 className="max-w-[761px] text-[34px] font-bold leading-[1.12] text-white sm:text-[42px] xl:text-[48px] xl:leading-[54px]">
            {heroTitleLine1}{' '}
            <span className="text-[#02F4FF]">{heroTitleHighlight}</span>
          </h1>

          <div className="mt-[10px] h-[5px] w-[40px] rounded-full bg-[#02F4FF]" />

          <p className="mt-7 max-w-[621px] text-[17px] font-normal leading-[28px] text-white sm:text-[19px] sm:leading-[29px] xl:mt-[34px]">
            {heroSubtitle}
          </p>

          <div className="mt-10 xl:mt-[54px]">
            <a
              href={primaryCtaUrl}
              className="inline-flex h-[48px] min-w-[235px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#02F4FF] px-6 text-[16px] font-semibold whitespace-nowrap text-[#061D54] shadow-lg transition hover:brightness-105"
            >
              <span>{primaryCtaText}</span>
              <ArrowRightIcon className="h-5 w-5 shrink-0" />
            </a>
          </div>
        </div>

        <div className="relative z-20 mx-auto h-[380px] w-full max-w-[540px] shrink-0 sm:h-[430px] lg:mx-0 lg:h-[460px] lg:w-[45%] lg:max-w-[632px] xl:h-[510px] xl:w-[632px] xl:mr-[66px]">
          <div className="relative h-full w-full overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={heroImageUrl}
              alt={heroTitleLine1}
              className="h-full w-full object-contain object-bottom lg:object-cover lg:object-top"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

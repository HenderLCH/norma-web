import React from 'react'
import { LandingPageDto } from '@/src/models/landingPage'
import { ArrowRightCircleIcon, ArrowRightIcon } from '@/src/styles/icons/icons'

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
  return (
    <>
      <section id="servicios" className="relative mx-auto w-full max-w-[1440px] px-6 py-20 lg:px-[173px]">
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

        <div className="mt-12 grid justify-items-center gap-10 md:grid-cols-3">
          {solutionsCards?.map((card, idx) => (
            <div
              key={idx}
              className="group relative flex h-[354px] w-full max-w-[281px] flex-col justify-between overflow-hidden rounded-[16px] bg-white shadow-[0px_4px_4px_0px_#D5D5D5] transition-shadow duration-300 hover:shadow-[0px_12px_24px_0px_rgba(0,32,75,0.16)]"
            >
              <div>
                <div className="h-[192px] w-full overflow-hidden rounded-t-[14px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={card.imageUrl}
                    alt={card.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="px-[14px] pt-3">
                  <h3 className="text-[22px] font-bold text-[#061D54]">{card.title}</h3>
                  <div className="mt-1 h-[5px] w-[40px] rounded-full bg-[#02F4FF]" />
                  <p className="mt-2.5 text-[14px] font-normal leading-[21px] text-[#141414]">
                    {card.description}
                  </p>
                </div>
              </div>

              <div className="flex justify-end px-4 pb-3">
                <a href={card.href} aria-label={card.title}>
                  <ArrowRightCircleIcon />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="asesoria" className="mx-auto w-full max-w-[1440px] px-4 py-8 lg:px-[78px]">
        <div className="relative mx-auto h-auto min-h-[444px] w-full max-w-[1283px] overflow-hidden rounded-[50px] bg-[#093594] lg:h-[444px]">
          <div className="pointer-events-none absolute top-0 left-[729px] hidden h-[444px] w-[584px] bg-gradient-to-l from-[#00204B] to-[#093594] lg:block" />

          {advisoryWatermarkUrl && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={advisoryWatermarkUrl}
              alt=""
              className="pointer-events-none absolute top-[214px] left-[973px] hidden h-[309px] w-[325px] object-contain opacity-20 lg:block"
            />
          )}

          <div
            className="relative h-[320px] w-full overflow-hidden lg:absolute lg:top-0 lg:left-0 lg:h-[444px] lg:w-[645px]"
            style={{
              clipPath: 'url(#asesoria-photo-clip)',
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={advisoryImageUrl}
              alt={advisoryTitleLine1}
              className="h-full w-full object-cover object-center lg:absolute lg:top-[-10px] lg:left-[-120px] lg:h-[470px] lg:w-[820px] lg:max-w-none"
            />
          </div>

          {advisoryWaveUrl && (
            <div className="pointer-events-none absolute top-[-338px] left-[436px] z-10 hidden h-[849.8px] w-[253.8px] items-center justify-center lg:flex">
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

          <div className="relative z-20 flex flex-col justify-center px-8 py-10 lg:absolute lg:top-0 lg:left-[690px] lg:h-full lg:px-0 lg:py-0">
            <h2 className="text-[34px] font-bold leading-[1.08] text-white sm:text-[48px] sm:leading-[52px]">
              <span className="block">{advisoryTitleLine1}</span>
              <span className="block">
                {advisoryTitlePrefix}{' '}
                <span className="text-[#02F4FF]">{advisoryTitleHighlight}</span>
              </span>
            </h2>
            <div className="mt-2 h-[5px] w-[40px] rounded-full bg-[#02F4FF]" />

            <ul className="mt-6 space-y-4">
              {advisoryBullets?.map((b, i) => (
                <li key={i} className="flex items-center gap-4 text-[18px] font-medium text-white sm:text-[20px]">
                  {advisoryCheckIconUrl && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={advisoryCheckIconUrl}
                      alt=""
                      className="h-[31px] w-[31px] shrink-0"
                    />
                  )}
                  <span>{b.text}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <a
                href={advisoryCtaUrl}
                className="inline-flex h-[48px] min-w-[235px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#02F4FF] px-6 text-[16px] font-semibold whitespace-nowrap text-[#061D54] shadow-lg transition hover:brightness-105"
              >
                <span>{advisoryCtaText}</span>
                <ArrowRightIcon className="h-5 w-5 shrink-0" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

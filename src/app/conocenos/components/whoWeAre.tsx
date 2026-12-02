import React from 'react'
import { AboutPageDto } from '@/src/models/aboutPage'

export function WhoWeAreSection({
  whoEyebrow,
  whoTitle,
  whoDescription,
  whoImageUrl,
  pillars,
}: AboutPageDto) {
  return (
    <>
      {/* Sección 1: ¿QUIÉNES SOMOS? */}
      <section className="mx-auto w-full max-w-[1440px] px-6 pt-14 pb-12 lg:px-12 xl:px-[78px]">
        <div className="grid items-center gap-10 lg:grid-cols-2 xl:gap-14">
          <div className="overflow-hidden rounded-[28px] lg:rounded-[40px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={whoImageUrl}
              alt={whoTitle}
              className="h-[260px] w-full object-cover sm:h-[340px] lg:h-[362px]"
            />
          </div>

          <div className="flex flex-col justify-center">
            <span className="text-[16px] font-bold tracking-wide uppercase text-[#061D54] sm:text-[20px]">
              {whoEyebrow}
            </span>
            <h2 className="mt-1 text-[32px] font-bold leading-[1.1] text-[#061D54] sm:text-[40px] xl:text-[48px] xl:leading-[52px]">
              {whoTitle}
            </h2>
            <div className="mt-2.5 h-[5px] w-[40px] rounded-full bg-[#02F4FF]" />
            <p className="mt-5 text-[17px] font-normal leading-[28px] text-[#141414] sm:text-[19px] sm:leading-[29px]">
              {whoDescription}
            </p>
          </div>
        </div>
      </section>

      {/* Sección 2: Propósito / Enfoque / Público */}
      <section className="mx-auto w-full max-w-[1440px] px-6 py-8 lg:px-12 xl:px-[84px]">
        <div className="rounded-[32px] bg-[#00204B]/[0.05] px-6 py-10 lg:rounded-[50px] lg:px-10 lg:py-11">
          <div className="grid gap-10 lg:grid-cols-[1fr_1px_1fr_1px_1fr] lg:items-start lg:gap-6">
            {pillars?.map((pillar, idx) => (
              <React.Fragment key={idx}>
                <div className="flex flex-col items-center text-center">
                  <div className="h-[133px] w-[201px] overflow-hidden rounded-[20px]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={pillar.imageUrl}
                      alt={pillar.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <h3 className="mt-5 text-[26px] font-bold leading-tight text-[#061D54] xl:text-[32px]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 max-w-[270px] text-[15px] font-normal leading-[22px] text-[#061D54] xl:text-[16px]">
                    {pillar.description}
                  </p>
                </div>

                {idx < (pillars?.length || 0) - 1 && (
                  <div className="hidden h-[240px] w-px self-center bg-[#02F4FF]/45 lg:block" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

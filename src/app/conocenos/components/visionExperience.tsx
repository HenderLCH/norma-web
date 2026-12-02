import React from 'react'
import { AboutPageDto } from '@/src/models/aboutPage'

export function VisionExperienceSection({
  visionEyebrow,
  visionTitle,
  visionDescription,
  visionImageUrl,
  experienceTitlePrefix,
  experienceTitleHighlight,
  experienceDescription,
  experienceImageUrl,
}: AboutPageDto) {
  return (
    <>
      {/* Sección 3: NUESTRA VISIÓN */}
      <section className="mx-auto w-full max-w-[1440px] px-6 py-12 lg:px-12 xl:px-[80px]">
        <div className="grid items-center gap-10 lg:grid-cols-2 xl:gap-14">
          <div className="order-2 flex flex-col justify-center lg:order-1">
            <span className="text-[16px] font-bold tracking-wide uppercase text-[#061D54] sm:text-[20px]">
              {visionEyebrow}
            </span>
            <h2 className="mt-1 text-[32px] font-bold leading-[1.1] text-[#061D54] sm:text-[40px] xl:text-[48px] xl:leading-[52px]">
              {visionTitle}
            </h2>
            <div className="mt-2.5 h-[5px] w-[40px] rounded-full bg-[#02F4FF]" />
            <p className="mt-5 max-w-[570px] text-[17px] font-normal leading-[28px] text-[#141414] sm:text-[19px] sm:leading-[29px]">
              {visionDescription}
            </p>
          </div>

          <div className="order-1 overflow-hidden rounded-[28px] lg:order-2 lg:rounded-[40px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={visionImageUrl}
              alt={visionTitle}
              className="h-[260px] w-full object-cover sm:h-[340px] lg:h-[362px]"
            />
          </div>
        </div>
      </section>

      {/* Sección 4: Banner Experiencia, acompañamiento y soluciones integrales */}
      <section className="mx-auto w-full max-w-[1440px] px-0 py-4 lg:px-12 lg:py-8 xl:px-[85px]">
        <div className="relative mx-auto w-full max-w-[1270px] overflow-hidden rounded-none bg-[#00204B] lg:h-[425px] lg:rounded-[40px]">
          {experienceImageUrl && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={experienceImageUrl}
              alt={`${experienceTitlePrefix} ${experienceTitleHighlight}`}
              className="pointer-events-none absolute inset-0 hidden h-full w-full object-cover object-center lg:block"
            />
          )}

          {experienceImageUrl && (
            <div className="relative h-[260px] w-full overflow-hidden sm:h-[320px] lg:hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={experienceImageUrl}
                alt={`${experienceTitlePrefix} ${experienceTitleHighlight}`}
                className="h-full w-full object-cover object-right"
              />
            </div>
          )}

          <div className="relative z-10 flex flex-col justify-center bg-gradient-to-b from-[#061d54] to-[#00204B] px-6 py-10 lg:h-full lg:w-[50%] lg:bg-none lg:px-12 lg:py-0 xl:w-[590px] xl:pl-[52px]">
            <h2 className="text-[32px] font-bold leading-[1.1] text-white sm:text-[40px] xl:text-[48px] xl:leading-[52px]">
              <span>{experienceTitlePrefix}</span>{' '}
              <span className="text-[#02F4FF]">{experienceTitleHighlight}</span>
            </h2>

            <p className="mt-5 max-w-[525px] text-[17px] font-normal leading-[27px] text-white xl:text-[19px] xl:leading-[29px]">
              {experienceDescription}
            </p>
          </div>
        </div>
      </section>
    </>
  )
}

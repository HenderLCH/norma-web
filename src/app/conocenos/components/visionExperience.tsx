import React from 'react'
import { AboutPageDto } from '@/src/models/aboutPage'
import { SplitFeatureSection } from '@/src/components/shared/splitFeatureSection'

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
      <SplitFeatureSection
        eyebrow={visionEyebrow}
        title={visionTitle}
        description={visionDescription}
        imageUrl={visionImageUrl}
        imagePosition="right"
      />

      {/* Banner: Experiencia, acompañamiento y soluciones integrales */}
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

            <div className="mt-3 h-[5px] w-[42px] rounded-full bg-[#02F4FF]" />

            <p className="mt-5 max-w-[525px] whitespace-pre-line text-[17px] font-normal leading-[27px] text-white xl:text-[19px] xl:leading-[29px]">
              {experienceDescription}
            </p>
          </div>
        </div>
      </section>
    </>
  )
}

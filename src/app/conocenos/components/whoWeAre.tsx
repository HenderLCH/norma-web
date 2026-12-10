import React from 'react'
import { AboutPageDto } from '@/src/models/aboutPage'
import { RichTextBlock } from '@/src/components/shared/richTextBlock'
import { SplitFeatureSection } from '@/src/components/shared/splitFeatureSection'

export function WhoWeAreSection({
  whoEyebrow,
  whoTitle,
  whoDescription,
  whoImageUrl,
  pillars,
}: AboutPageDto) {
  return (
    <>
      <SplitFeatureSection
        eyebrow={whoEyebrow}
        title={whoTitle}
        description={whoDescription}
        imageUrl={whoImageUrl}
        imagePosition="left"
        className="pt-14 pb-12"
      />

      {/* Bloque: Propósito / Enfoque / Público */}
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
                  <RichTextBlock
                    text={pillar.description}
                    className="mt-2 max-w-[270px] text-[15px] font-normal leading-[22px] text-[#061D54] xl:text-[16px]"
                  />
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

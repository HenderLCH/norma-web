import React from 'react'
import { AboutPageDto } from '@/src/models/aboutPage'
import { SplitFeatureSection } from '@/src/components/shared/splitFeatureSection'
import { SpecialtyAreasGrid } from './specialtyAreasGrid'
import { RichTextBlock } from '@/src/components/shared/richTextBlock'

export function ProposalValuesAreasSection({
  proposalEyebrow,
  proposalTitle,
  proposalDescription,
  proposalImageUrl,
  valuesTitle,
  values,
  areasTitle,
  areas,
}: AboutPageDto) {
  return (
    <>
      <SplitFeatureSection
        eyebrow={proposalEyebrow}
        title={proposalTitle}
        description={proposalDescription}
        imageUrl={proposalImageUrl}
        imagePosition="left"
        className="py-14"
      />

      {/* Nuestros valores */}
      <section className="mx-auto w-full max-w-[1440px] px-6 py-10 lg:px-12 xl:px-[84px]">
        <div className="text-center">
          <div className="inline-block text-left">
            <h2 className="text-[32px] font-bold leading-tight text-[#061D54] sm:text-[40px] sm:leading-[52px]">
              {valuesTitle}
            </h2>
            <div className="mt-1 h-[5px] w-[40px] rounded-full bg-[#02F4FF]" />
          </div>
        </div>

        <div className="mt-10 grid justify-items-center gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values?.map((val, idx) => (
            <div
              key={idx}
              className="flex min-h-[291px] w-full max-w-[290px] flex-col items-center rounded-[20px] border border-[#02F4FF] bg-white px-5 pt-7 pb-6 text-center shadow-[0px_4px_4px_0px_#C4C4C4] transition-shadow duration-300 hover:shadow-[0px_10px_20px_0px_rgba(2,244,255,0.2)]"
            >
              <div className="flex h-[126px] w-[126px] items-center justify-center rounded-full bg-[#F5F9FF] p-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={val.iconUrl}
                  alt={val.title}
                  className="h-[88px] w-[88px] object-contain"
                />
              </div>

              <div className="mt-4 inline-block text-left">
                <h3 className="text-center text-[26px] font-bold leading-tight text-[#061D54] xl:text-[30px]">
                  {val.title}
                </h3>
                <div className="mt-1.5 h-[5px] w-[45px] rounded-full bg-[#02F4FF]" />
              </div>

              <RichTextBlock
                text={val.description}
                className="mt-3 text-[15px] font-normal leading-[21px] text-[#061D54] xl:text-[16px]"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Nuestras áreas de especialidad */}
      <SpecialtyAreasGrid title={areasTitle} areas={areas} />
    </>
  )
}

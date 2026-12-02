import React from 'react'
import { AboutPageDto } from '@/src/models/aboutPage'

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
      {/* Sección 5: NUESTRA PROPUESTA */}
      <section className="mx-auto w-full max-w-[1440px] px-6 py-14 lg:px-12 xl:px-[80px]">
        <div className="grid items-center gap-10 lg:grid-cols-2 xl:gap-14">
          <div className="overflow-hidden rounded-[28px] lg:rounded-[40px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={proposalImageUrl}
              alt={proposalTitle}
              className="h-[260px] w-full object-cover sm:h-[340px] lg:h-[362px]"
            />
          </div>

          <div className="flex flex-col justify-center">
            <span className="text-[16px] font-bold tracking-wide uppercase text-[#061D54] sm:text-[20px]">
              {proposalEyebrow}
            </span>
            <h2 className="mt-1 text-[32px] font-bold leading-[1.1] text-[#061D54] sm:text-[40px] xl:text-[48px] xl:leading-[52px]">
              {proposalTitle}
            </h2>
            <div className="mt-2.5 h-[5px] w-[40px] rounded-full bg-[#02F4FF]" />
            <p className="mt-5 text-[17px] font-normal leading-[28px] text-[#141414] sm:text-[19px] sm:leading-[29px]">
              {proposalDescription}
            </p>
          </div>
        </div>
      </section>

      {/* Sección 6: Nuestros valores */}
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

              <p className="mt-3 text-[15px] font-normal leading-[21px] text-[#061D54] xl:text-[16px]">
                {val.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Sección 7: Nuestras áreas de especialidad */}
      <section className="mx-auto w-full max-w-[1440px] px-6 py-12 lg:px-12 xl:px-[80px]">
        <div className="text-center">
          <div className="inline-block text-left">
            <h2 className="text-[30px] font-bold leading-tight text-[#061D54] sm:text-[40px] sm:leading-[52px]">
              {areasTitle}
            </h2>
            <div className="mt-1 h-[5px] w-[40px] rounded-full bg-[#02F4FF]" />
          </div>
        </div>

        <div className="mt-10 grid justify-items-center gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {areas?.map((area, idx) => (
            <div
              key={idx}
              className="flex min-h-[150px] w-full max-w-[340px] items-center gap-3 rounded-[20px] border border-[#02F4FF] bg-white px-4 py-4 shadow-[0px_4px_4px_0px_#C4C4C4] transition-shadow duration-300 hover:shadow-[0px_10px_20px_0px_rgba(2,244,255,0.2)]"
            >
              <div className="h-[88px] w-[88px] shrink-0 xl:h-[96px] xl:w-[96px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={area.iconUrl}
                  alt={area.title}
                  className="h-full w-full object-contain"
                />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="text-[15px] font-bold leading-[1.2] text-[#061D54] xl:text-[16px]">
                  {area.title}
                </h3>
                <p className="mt-2 text-justify text-[12px] font-normal leading-[18px] text-[#061D54]">
                  {area.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

import React from 'react'
import { ProfileSupportAreaDto } from '@/src/models/profilePage'

interface SupportAreasSectionProps {
  title: string
  subtitle?: string
  areas: ProfileSupportAreaDto[]
}

export function SupportAreasSection({ title, subtitle, areas }: SupportAreasSectionProps) {
  const isThreeCols = (areas?.length || 0) <= 3

  return (
    <section className="mx-auto w-full max-w-[1440px] px-6 py-12 lg:px-12 xl:px-[88px]">
      <div>
        <h2 className="text-[32px] font-bold leading-tight text-[#061D54] sm:text-[42px] xl:text-[50px] xl:leading-[56px]">
          {title}
        </h2>
        <div className="mt-2 h-[5px] w-[40px] rounded-full bg-[#02F4FF]" />
        {subtitle && (
          <p className="mt-3 max-w-[920px] text-[17px] font-normal leading-[28px] text-[#141414] sm:text-[19px]">
            {subtitle}
          </p>
        )}
      </div>

      <div
        className={`mt-10 grid gap-6 ${
          isThreeCols ? 'md:grid-cols-3' : 'sm:grid-cols-2 xl:grid-cols-4'
        }`}
      >
        {areas?.map((area, idx) => (
          <div
            key={idx}
            className="flex min-h-[150px] w-full items-center gap-4 rounded-[20px] border border-[#02F4FF] bg-white px-5 py-4 shadow-[0px_4px_4px_0px_#C4C4C4] transition-shadow duration-300 hover:shadow-[0px_10px_20px_0px_rgba(2,244,255,0.2)]"
          >
            <div
              className={`shrink-0 ${
                isThreeCols ? 'h-[104px] w-[104px]' : 'h-[86px] w-[86px] xl:h-[94px] xl:w-[94px]'
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={area.iconUrl}
                alt={area.title}
                className="h-full w-full object-contain"
              />
            </div>

            <div className="min-w-0 flex-1">
              <h3
                className={`font-bold leading-[1.2] text-[#061D54] ${
                  isThreeCols ? 'text-[20px] xl:text-[22px]' : 'text-[15px] xl:text-[16px]'
                }`}
              >
                {area.title}
              </h3>
              <p
                className={`mt-2 text-justify font-normal text-[#061D54] ${
                  isThreeCols
                    ? 'text-[14px] leading-[20px]'
                    : 'text-[12px] leading-[18px]'
                }`}
              >
                {area.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

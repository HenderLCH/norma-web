import React from 'react'
import Link from 'next/link'
import { ServiceDetailDto } from '@/src/models/servicesPage'
import { ArrowRightCircleIcon } from '@/src/styles/icons/icons'
import { RichTextBlock } from '@/src/components/shared/richTextBlock'

interface ServicesGridSectionProps {
  servicesTitle: string
  servicesSubtitle: string
  services: ServiceDetailDto[]
}

export function ServicesGridSection({
  servicesTitle,
  servicesSubtitle,
  services,
}: ServicesGridSectionProps) {
  return (
    <section className="mx-auto w-full max-w-[1440px] px-6 py-16 lg:px-12 xl:px-[88px]">
      <div className="text-center">
        <div className="inline-block text-left">
          <h2 className="text-[34px] font-bold leading-tight text-[#061D54] sm:text-[46px] sm:leading-[54px]">
            {servicesTitle}
          </h2>
          <div className="mt-1.5 h-[5px] w-[40px] rounded-full bg-[#02F4FF]" />
        </div>
        <RichTextBlock
          text={servicesSubtitle}
          className="mx-auto mt-3 max-w-[680px] text-[17px] font-normal leading-[28px] text-[#141414] sm:text-[19px]"
        />
      </div>

      <div className="mt-14 flex flex-wrap justify-center gap-7">
        {services?.map((service) => (
          <Link
            key={service.slug}
            href={`/servicios/${service.slug}`}
            className="group flex min-h-[378px] w-full max-w-[295px] flex-col justify-between rounded-[20px] border border-[#02F4FF] bg-white px-6 pt-7 pb-5 shadow-[0px_4px_4px_0px_#C4C4C4] transition-shadow duration-300 hover:shadow-[0px_12px_24px_0px_rgba(0,32,75,0.14)]"
          >
            <div>
              <div className="mx-auto flex h-[142px] w-[142px] items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={service.iconUrl}
                  alt={service.title}
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <h3 className="mt-5 text-[21px] font-bold leading-snug text-[#061D54] xl:text-[22px]">
                {service.title}
              </h3>
              <div className="mt-1.5 h-[5px] w-[40px] rounded-full bg-[#02F4FF]" />
              <RichTextBlock
                text={service.shortDescription}
                className="mt-3 text-justify text-[14px] font-normal leading-[22px] text-[#141414]"
              />
            </div>

            <div className="mt-4 flex justify-end">
              <span aria-hidden="true">
                <ArrowRightCircleIcon />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

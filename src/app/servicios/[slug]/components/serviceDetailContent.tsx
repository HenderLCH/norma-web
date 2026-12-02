import React from 'react'
import Link from 'next/link'
import { ServiceDetailDto } from '@/src/models/servicesPage'
import { ArrowRightCircleIcon, ArrowRightIcon } from '@/src/styles/icons/icons'

export function ServiceDetailContent({
  iconUrl,
  includesTitle,
  includesDescription,
  gestionsTitle,
  gestions,
  idealForTitle,
  idealForItems,
  requirementsTitle,
  requirements,
  importantInfoTitle,
  importantInfoText,
  ctaTitlePrefix,
  ctaTitleHighlight,
  ctaButtonText,
  ctaButtonUrl,
  ctaImageUrl,
}: ServiceDetailDto) {
  return (
    <section className="mx-auto w-full max-w-[1440px] px-6 py-14 lg:px-12 xl:px-[90px]">
      <div className="grid gap-12 lg:grid-cols-[1.55fr_1fr] lg:items-start xl:gap-16">
        {/* Columna Izquierda: Qué incluye + Principales gestiones + Banner CTA interno */}
        <div className="flex flex-col">
          {/* ¿Qué incluye este servicio? */}
          <div>
            <h2 className="text-[32px] font-bold leading-[1.12] text-[#061D54] sm:text-[42px] xl:text-[48px] xl:leading-[52px]">
              {includesTitle}
            </h2>
            <div className="mt-2.5 h-[5px] w-[40px] rounded-full bg-[#02F4FF]" />
            <p className="mt-5 max-w-[760px] text-[17px] font-normal leading-[28px] text-[#141414] sm:text-[19px] sm:leading-[29px]">
              {includesDescription}
            </p>
          </div>

          {/* Principales gestiones */}
          <div className="mt-12">
            <h3 className="text-[28px] font-bold leading-tight text-[#061D54] sm:text-[36px] xl:text-[40px]">
              {gestionsTitle}
            </h3>
            <div className="mt-2 h-[5px] w-[40px] rounded-full bg-[#02F4FF]" />

            <ul className="mt-7 space-y-5">
              {gestions?.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3.5 text-[17px] leading-[28px] text-[#141414] sm:text-[20px] xl:text-[22px] xl:leading-[31px]">
                  <span className="mt-1 shrink-0 scale-90">
                    <ArrowRightCircleIcon />
                  </span>
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Banner CTA Interno: ¿Necesitas respaldo legal para tu empresa? */}
          <div className="relative mt-14 w-full max-w-[742px] overflow-hidden rounded-[28px] bg-[#00204B] sm:h-[349px] sm:rounded-[40px]">
            {ctaImageUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={ctaImageUrl}
                alt={`${ctaTitlePrefix} ${ctaTitleHighlight}`}
                className="pointer-events-none absolute inset-0 hidden h-full w-full object-cover object-center sm:block"
              />
            )}

            {ctaImageUrl && (
              <div className="relative h-[220px] w-full overflow-hidden sm:hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={ctaImageUrl}
                  alt={`${ctaTitlePrefix} ${ctaTitleHighlight}`}
                  className="h-full w-full object-cover object-right-top"
                />
              </div>
            )}

            <div className="relative z-10 flex flex-col justify-center bg-gradient-to-b from-[#061d54] to-[#00204B] px-6 py-8 sm:h-full sm:w-[42%] sm:bg-none sm:py-7 sm:pr-2 sm:pl-9">
              <h3 className="text-[28px] font-bold leading-[1.15] text-white sm:max-w-[230px] sm:text-[31px] sm:leading-[38px] xl:text-[34px] xl:leading-[42px]">
                <span>{ctaTitlePrefix}</span>{' '}
                <span className="text-[#02F4FF]">{ctaTitleHighlight}</span>
              </h3>
              <div className="mt-2 h-[5px] w-[40px] rounded-full bg-white" />

              <div className="mt-6 flex justify-center sm:justify-start">
                <Link
                  href={ctaButtonUrl || '/#asesoria'}
                  className="inline-flex h-[46px] w-fit items-center justify-center gap-2 rounded-full bg-[#02F4FF] px-5 text-[14px] font-semibold whitespace-nowrap text-[#061D54] shadow-lg transition hover:brightness-105 sm:h-[48px] sm:px-6 sm:text-[15px]"
                >
                  <span>{ctaButtonText}</span>
                  <ArrowRightIcon className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Columna Derecha: Ideal para + Requisitos generales + Información importante */}
        <aside className="flex flex-col gap-7">
          {/* Tarjeta 1: Ideal para: */}
          <div className="rounded-[20px] border border-[#02F4FF] bg-[#F4FAFF] px-6 py-7 shadow-[0px_4px_4px_0px_#C4C4C4]">
            <div className="flex items-center gap-4">
              {iconUrl && (
                <div className="h-[96px] w-[96px] shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={iconUrl}
                    alt={idealForTitle}
                    className="h-full w-full object-contain"
                  />
                </div>
              )}
              <div>
                <h3 className="text-[32px] font-bold leading-[1.08] text-[#061D54] xl:text-[40px]">
                  {idealForTitle}
                </h3>
                <div className="mt-2 h-[5px] w-[42px] rounded-full bg-[#02F4FF]" />
              </div>
            </div>

            <ul className="mt-7 space-y-5">
              {idealForItems?.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-[16px] leading-[24px] text-[#141414] xl:text-[18px] xl:leading-[26px]">
                  <span className="mt-0.5 shrink-0 scale-85">
                    <ArrowRightCircleIcon />
                  </span>
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tarjeta 2: Requisitos generales */}
          <div className="rounded-[20px] border border-[#02F4FF] bg-[#F4FAFF] px-6 py-6 shadow-[0px_4px_4px_0px_#C4C4C4]">
            <h3 className="text-[21px] font-bold leading-snug text-[#061D54] xl:text-[22px]">
              {requirementsTitle}
            </h3>
            <div className="mt-1.5 h-[5px] w-[40px] rounded-full bg-[#02F4FF]" />

            <ul className="mt-4 list-disc space-y-2 pl-5 text-[14px] font-normal leading-[22px] text-[#141414]">
              {requirements?.map((req, idx) => (
                <li key={idx}>{req.text}</li>
              ))}
            </ul>
          </div>

          {/* Tarjeta 3: Información importante */}
          <div className="rounded-[20px] border border-[#02F4FF] bg-[#F4FAFF] px-6 py-6 shadow-[0px_4px_4px_0px_#C4C4C4]">
            <h3 className="text-[21px] font-bold leading-snug text-[#061D54] xl:text-[22px]">
              {importantInfoTitle}
            </h3>
            <div className="mt-1.5 h-[5px] w-[40px] rounded-full bg-[#02F4FF]" />

            <p className="mt-4 text-justify text-[14px] font-normal leading-[22px] text-[#141414]">
              {importantInfoText}
            </p>
          </div>
        </aside>
      </div>
    </section>
  )
}

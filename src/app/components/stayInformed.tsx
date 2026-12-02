import React from 'react'
import { LandingPageDto } from '@/src/models/landingPage'
import { ArrowRightIcon } from '@/src/styles/icons/icons'

export function StayInformedSection({
  stayInformedTitlePrefix,
  stayInformedTitleHighlight,
  stayInformedDescription,
  stayInformedCtaText,
  stayInformedCtaUrl,
  stayInformedImageUrl,
}: LandingPageDto) {
  if (!stayInformedTitlePrefix && !stayInformedTitleHighlight && !stayInformedImageUrl) {
    return null
  }

  return (
    <section
      id="mantente-informado"
      className="mx-auto w-full max-w-[1440px] px-0 pt-0 pb-0 lg:px-10 lg:pt-4 lg:pb-16 xl:px-[64px]"
    >
      <div className="relative mx-auto w-full max-w-[1313px] overflow-hidden rounded-none bg-[#002B8A] lg:h-[442px] lg:rounded-[51px]">
        {/* Imagen completa en Desktop (foto izquierda + curva cian + degradado azul derecho) */}
        {stayInformedImageUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={stayInformedImageUrl}
            alt={`${stayInformedTitlePrefix} ${stayInformedTitleHighlight}`}
            className="pointer-events-none absolute inset-0 hidden h-full w-full object-cover object-center lg:block"
          />
        )}

        {/* Foto superior en Mobile (enfoque al rostro izquierdo) */}
        {stayInformedImageUrl && (
          <div className="relative h-[260px] w-full overflow-hidden sm:h-[320px] lg:hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={stayInformedImageUrl}
              alt={`${stayInformedTitlePrefix} ${stayInformedTitleHighlight}`}
              className="h-full w-full object-cover object-left"
            />
          </div>
        )}

        {/* Contenido derecho en Desktop / bloque inferior en Mobile */}
        <div className="relative z-10 flex flex-col justify-center bg-gradient-to-b from-[#061d54] to-[#00204B] px-6 py-10 lg:absolute lg:top-0 lg:left-[56%] lg:h-full lg:w-[42%] lg:bg-none lg:px-0 lg:py-0">
          <h2 className="text-[34px] font-bold leading-[1.08] text-white sm:text-[42px] xl:text-[48px] xl:leading-[52px]">
            <span>{stayInformedTitlePrefix}</span>{' '}
            <span className="text-[#02F4FF]">{stayInformedTitleHighlight}</span>
          </h2>

          <div className="mt-2 h-[5px] w-[40px] rounded-full bg-[#02F4FF]" />

          <p className="mt-6 max-w-[495px] text-[17px] font-medium leading-[27px] text-white xl:mt-7 xl:text-[19px] xl:leading-[29px]">
            {stayInformedDescription}
          </p>

          <div className="mt-8 xl:mt-9">
            <a
              href={stayInformedCtaUrl}
              className="inline-flex h-[48px] w-[235px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#02F4FF] px-6 text-[16px] font-semibold whitespace-nowrap text-[#061D54] shadow-lg transition hover:brightness-105"
            >
              <span>{stayInformedCtaText}</span>
              <ArrowRightIcon className="h-5 w-5 shrink-0" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

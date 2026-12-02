import React from 'react'
import { AboutPageDto } from '@/src/models/aboutPage'

export function AboutHeroSection({
  heroTitlePrefix,
  heroTitleHighlight,
  heroSubtitle,
  heroImageUrl,
}: AboutPageDto) {
  return (
    <section className="relative w-full overflow-hidden bg-[linear-gradient(90deg,#01204c_0%,#01204c_48%,#0d40b8_100%)]">
      <div className="relative mx-auto w-full max-w-[1440px] lg:h-[515px]">
        {/* Imagen de fondo en Desktop con altura exacta igual al Hero del Home (515px) sin recortar la cabeza */}
        {heroImageUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={heroImageUrl}
            alt={`${heroTitlePrefix} ${heroTitleHighlight}`}
            className="pointer-events-none absolute inset-0 hidden h-full w-full object-contain object-right-bottom lg:block"
          />
        )}

        {/* Contenido derecho en Desktop / superior en Mobile */}
        <div className="relative z-20 px-6 pt-10 pb-8 lg:ml-[45%] lg:flex lg:h-full lg:w-[52%] lg:flex-col lg:justify-center lg:px-6 lg:py-0 xl:ml-[675px] xl:w-[640px] xl:px-0">
          <h1 className="text-[38px] font-bold leading-[1.08] text-white sm:text-[48px] xl:text-[60px] xl:leading-[60px]">
            <span>{heroTitlePrefix}</span>{' '}
            <span className="text-[#02F4FF]">{heroTitleHighlight}</span>
          </h1>

          <div className="mt-3 h-[5px] w-[40px] rounded-full bg-[#02F4FF]" />

          <p className="mt-6 max-w-[621px] text-[17px] font-normal leading-[28px] text-white sm:text-[19px] sm:leading-[29px]">
            {heroSubtitle}
          </p>
        </div>

        {/* Foto adaptada en Mobile */}
        {heroImageUrl && (
          <div className="relative h-[300px] w-full overflow-hidden sm:h-[360px] lg:hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={heroImageUrl}
              alt={`${heroTitlePrefix} ${heroTitleHighlight}`}
              className="h-full w-full object-cover object-[18%_bottom]"
            />
          </div>
        )}
      </div>
    </section>
  )
}

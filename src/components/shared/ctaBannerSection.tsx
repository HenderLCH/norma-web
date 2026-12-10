import React from 'react'
import { ArrowRightIcon } from '@/src/styles/icons/icons'
import { RichTextBlock } from '@/src/components/shared/richTextBlock'
import { ChatActionLink } from '@/src/components/shared/chatActionLink'

export interface CtaBannerSectionProps {
  titlePrefix: string
  titleHighlight: string
  description: string
  buttonText: string
  buttonUrl: string
  imageUrl?: string
  overlayImageUrl?: string
  splitFirstWord?: boolean
}

export function CtaBannerSection({
  titlePrefix,
  titleHighlight,
  description,
  buttonText,
  buttonUrl,
  imageUrl,
  overlayImageUrl,
  splitFirstWord = false,
}: CtaBannerSectionProps) {
  const prefixWords = (titlePrefix || '').trim().split(/\s+/)
  const shouldSplit = splitFirstWord && prefixWords.length > 1
  const firstLine = shouldSplit ? prefixWords[0] : titlePrefix
  const secondLinePrefix = shouldSplit ? prefixWords.slice(1).join(' ') : ''

  // Modo banner con imagen superpuesta (ej. Asistente NORMA sobresaliendo por arriba, igual que en Figma)
  if (overlayImageUrl) {
    return (
      <section className="mx-auto w-full max-w-[1440px] px-4 pt-6 pb-12 lg:px-12 lg:pt-8 lg:pb-16 xl:px-[80px]">
        <div className="relative mx-auto w-full max-w-[1262px] overflow-hidden rounded-[24px] bg-[#001D6E] lg:aspect-[1021/445] lg:overflow-visible lg:rounded-none lg:bg-transparent">
          {/* Fondo del banner en Desktop (ocupa el 77.5% inferior con esquinas inferiores redondeadas) */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-[77.5%] overflow-hidden rounded-b-[28px] bg-gradient-to-r from-[#00185E] via-[#002B8F] to-[#0034B8] lg:block">
            {imageUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={imageUrl}
                alt=""
                className="h-full w-full object-cover object-center"
              />
            )}
          </div>

          {/* Imagen superpuesta en Desktop (sobresale por encima del borde superior del banner) */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={overlayImageUrl}
            alt={`${titlePrefix} ${titleHighlight}`}
            className="pointer-events-none absolute inset-0 hidden h-full w-full rounded-b-[28px] object-contain object-right-bottom lg:block"
          />

          {/* Cabecera visual en Mobile */}
          <div className="relative h-[240px] w-full overflow-hidden bg-white sm:h-[300px] lg:hidden">
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[76%] bg-gradient-to-r from-[#00185E] via-[#002B8F] to-[#0034B8]">
              {imageUrl && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={imageUrl}
                  alt=""
                  className="h-full w-full object-cover object-center"
                />
              )}
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={overlayImageUrl}
              alt={`${titlePrefix} ${titleHighlight}`}
              className="relative z-10 h-full w-full object-cover object-[85%_top]"
            />
          </div>

          {/* Contenido de texto y botón */}
          <div className="relative z-10 flex flex-col justify-center bg-gradient-to-b from-[#001C6B] to-[#00288A] px-6 py-8 lg:h-full lg:w-[49%] lg:bg-none lg:pt-[100px] lg:pr-4 lg:pb-8 lg:pl-12 xl:w-[50%] xl:max-w-[600px] xl:pt-[124px] xl:pl-[68px]">
            <h2 className="text-[30px] font-bold leading-[1.08] text-white sm:text-[38px] lg:text-[42px] xl:text-[50px] xl:leading-[53px]">
              <span>{titlePrefix}</span>{' '}
              <span className="text-[#02F4FF]">{titleHighlight}</span>
            </h2>

            <div className="mt-3 h-[5px] w-[46px] rounded-full bg-[#02F4FF]" />

            <RichTextBlock
              text={description}
              linkClassName="[&_a]:underline [&_a]:text-[#02F4FF]"
              className="mt-4 max-w-[490px] text-[16px] font-normal leading-[25px] text-white/95 lg:text-[17px] lg:leading-[26px] xl:text-[18px] xl:leading-[28px]"
            />

            <div className="mt-6 flex justify-center sm:justify-start">
              <ChatActionLink
                href={buttonUrl}
                label={buttonText}
                className="inline-flex h-[46px] min-w-[197px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#02F4FF] px-6 text-[15px] font-semibold whitespace-nowrap text-[#061D54] shadow-lg transition hover:brightness-105 lg:text-[16px]"
              >
                <span>{buttonText}</span>
                <ArrowRightIcon className="h-5 w-5 shrink-0" />
              </ChatActionLink>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="mx-auto w-full max-w-[1440px] px-0 pt-6 pb-0 lg:px-12 lg:pt-8 lg:pb-16 xl:px-[80px]">
      <div className="relative mx-auto w-full max-w-[1278px] overflow-hidden rounded-none bg-[#00204B] lg:h-[440px] lg:rounded-[50px]">
        {imageUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={imageUrl}
            alt={`${titlePrefix} ${titleHighlight}`}
            className="pointer-events-none absolute inset-0 hidden h-full w-full object-cover object-center lg:block"
          />
        )}

        {imageUrl && (
          <div className="relative h-[260px] w-full overflow-hidden sm:h-[320px] lg:hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imageUrl}
              alt={`${titlePrefix} ${titleHighlight}`}
              className="h-full w-full object-cover object-right-top"
            />
          </div>
        )}

        <div className="relative z-10 flex flex-col justify-center bg-gradient-to-b from-[#061d54] to-[#00204B] px-6 py-10 lg:h-full lg:w-[47%] lg:bg-none lg:px-12 lg:py-0 xl:w-[48%] xl:max-w-[580px] xl:pl-[68px]">
          <h2 className="text-[36px] font-bold leading-[1.08] text-white sm:text-[42px] xl:text-[50px] xl:leading-[54px]">
            {shouldSplit ? (
              <>
                <span className="block">{firstLine}</span>
                <span className="block xl:whitespace-nowrap">
                  {secondLinePrefix ? `${secondLinePrefix} ` : ''}
                  <span className="text-[#02F4FF]">{titleHighlight}</span>
                </span>
              </>
            ) : (
              <>
                <span>{titlePrefix}</span>{' '}
                <span className="text-[#02F4FF]">{titleHighlight}</span>
              </>
            )}
          </h2>

          <div className="mt-3 h-[5px] w-[46px] rounded-full bg-[#02F4FF]" />

          <RichTextBlock
            text={description}
            linkClassName="[&_a]:underline [&_a]:text-[#02F4FF]"
            className="mt-5 max-w-[490px] text-[17px] font-normal leading-[27px] text-white xl:text-[19px] xl:leading-[29px]"
          />

          <div className="mt-7">
            <ChatActionLink
              href={buttonUrl}
              label={buttonText}
              className="inline-flex h-[48px] min-w-[197px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#02F4FF] px-6 text-[16px] font-semibold whitespace-nowrap text-[#061D54] shadow-lg transition hover:brightness-105"
            >
              <span>{buttonText}</span>
              <ArrowRightIcon className="h-5 w-5 shrink-0" />
            </ChatActionLink>
          </div>
        </div>
      </div>
    </section>
  )
}

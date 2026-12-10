import React from 'react'
import { ArrowRightIcon } from '@/src/styles/icons/icons'
import { RichTextBlock } from '@/src/components/shared/richTextBlock'
import { ChatActionLink } from '@/src/components/shared/chatActionLink'

export interface PageHeroProps {
  id?: string
  titlePrefix: string
  titleHighlight: string
  subtitle: string
  ctaText?: string
  ctaUrl?: string
  heroImageUrl?: string
  heroWaveUrl?: string
  imagePosition?: 'left' | 'right'
  mobileWavePosition?: 'left' | 'right'
  showDecorativeBars?: boolean
  titleSize?: 'default' | 'large'
  fullCoverWave?: boolean
}

export function PageHero({
  id,
  titlePrefix,
  titleHighlight,
  subtitle,
  ctaText,
  ctaUrl,
  heroImageUrl,
  heroWaveUrl,
  imagePosition = 'right',
  mobileWavePosition = 'left',
  showDecorativeBars = false,
  titleSize = 'default',
  fullCoverWave = false,
}: PageHeroProps) {
  const isImageLeft = imagePosition === 'left'
  const isFullCoverWave = fullCoverWave || (!heroImageUrl && Boolean(heroWaveUrl))

  return (
    <section
      id={id}
      className="relative w-full overflow-hidden bg-gradient-to-l from-[#0d40ba] via-[#061d54] via-[52.88%] to-[#061d54]"
    >
      {/* Fondo / onda a ancho completo */}
      {isFullCoverWave && heroWaveUrl && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={heroWaveUrl}
          alt=""
          className={`pointer-events-none absolute inset-0 hidden h-full w-full object-cover lg:block ${
            fullCoverWave
              ? 'object-center'
              : 'object-[center_42%] [mask-image:linear-gradient(to_bottom,transparent_0%,black_8%,black_100%)]'
          }`}
        />
      )}

      <div
        className={`relative mx-auto flex min-h-[515px] max-w-[1440px] flex-col lg:items-end lg:justify-between ${
          isImageLeft ? 'lg:flex-row-reverse' : 'lg:flex-row'
        }`}
      >
        {/* Barras verticales translúcidas decorativas (estilo Home) */}
        {showDecorativeBars && (
          <div className="pointer-events-none absolute top-[92px] left-[45%] z-10 hidden h-[484px] w-[263px] lg:block xl:left-[654px]">
            <div className="absolute top-[221px] left-0 h-[263px] w-[78.8px] rounded-[100px] bg-gradient-to-r from-[#02F4FF]/5 to-[#30E1EB]/15" />
            <div className="absolute top-[105px] left-[92px] h-[379px] w-[78.1px] rounded-[100px] bg-gradient-to-r from-[#02F4FF]/5 to-[#30E1EB]/15" />
            <div className="absolute top-0 left-[184px] h-[484px] w-[78.6px] rounded-[100px] bg-gradient-to-r from-[#02F4FF]/5 to-[#30E1EB]/15" />
          </div>
        )}

        {/* Onda decorativa flotante cuando sí hay foto recortada separada */}
        {!isFullCoverWave && heroWaveUrl && (
          <div className="pointer-events-none absolute top-[35px] left-[-306px] z-10 flex h-[693px] w-[1982px] items-center justify-center">
            <div className="flex-none rotate-[-6.51deg]">
              <div className="relative h-[476px] w-[1940px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={heroWaveUrl}
                  alt=""
                  className="absolute inset-0 h-full w-full max-w-none object-cover"
                />
              </div>
            </div>
          </div>
        )}

        {/* Bloque de texto */}
        <div
          className={`relative z-20 px-6 pt-10 pb-8 lg:self-center lg:py-12 ${
            isFullCoverWave
              ? isImageLeft
                ? 'lg:ml-auto lg:w-[45%] lg:pr-10 lg:pl-6 xl:w-[45%] xl:pr-[70px] xl:pl-8'
                : 'lg:w-[45%] lg:pr-6 lg:pl-10 xl:w-[45%] xl:pt-[56px] xl:pb-12 xl:pr-8 xl:pl-[70px]'
              : isImageLeft
                ? 'lg:ml-auto lg:w-[52%] lg:pr-10 lg:pl-6 xl:w-[640px] xl:mr-[100px] xl:px-0'
                : 'lg:w-[52%] lg:pr-6 lg:pl-10 xl:w-[680px] xl:pt-[56px] xl:pb-12 xl:pl-[70px]'
          }`}
        >
          <h1
            className={
              titleSize === 'large'
                ? 'text-[38px] font-bold leading-[1.08] text-white sm:text-[48px] xl:text-[60px] xl:leading-[60px]'
                : 'max-w-full text-[34px] font-bold leading-[1.12] text-white sm:text-[42px] xl:text-[48px] xl:leading-[54px]'
            }
          >
            {titlePrefix}{' '}
            <span className="text-[#02F4FF]">{titleHighlight}</span>
          </h1>

          <div className="mt-[10px] h-[5px] w-[40px] rounded-full bg-[#02F4FF]" />

          <RichTextBlock
            text={subtitle}
            linkClassName="[&_a]:underline [&_a]:text-[#02F4FF]"
            className={`mt-7 text-[17px] font-normal leading-[28px] text-white sm:text-[18px] sm:leading-[28px] xl:mt-[34px] xl:text-[19px] xl:leading-[29px] ${
              isFullCoverWave ? 'max-w-[560px]' : 'max-w-[621px]'
            }`}
          />

          {ctaText && (
            <div className="mt-10 xl:mt-[54px]">
              <ChatActionLink
                href={ctaUrl}
                label={ctaText}
                className="inline-flex h-[48px] min-w-[235px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#02F4FF] px-6 text-[16px] font-semibold whitespace-nowrap text-[#061D54] shadow-lg transition hover:brightness-105"
              >
                <span>{ctaText}</span>
                <ArrowRightIcon className="h-5 w-5 shrink-0" />
              </ChatActionLink>
            </div>
          )}
        </div>

        {/* Foto del profesional recortada (Desktop y Mobile) */}
        {heroImageUrl && (
          <div
            className={`relative z-20 mx-auto h-[380px] w-full max-w-[540px] shrink-0 sm:h-[430px] lg:mx-0 lg:h-[460px] lg:w-[45%] lg:max-w-[632px] xl:h-[510px] xl:w-[632px] ${
              isImageLeft ? 'xl:ml-[40px]' : 'xl:mr-[66px]'
            }`}
          >
            <div className="relative h-full w-full overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={heroImageUrl}
                alt={titlePrefix}
                className="h-full w-full object-contain object-bottom lg:object-cover lg:object-top"
              />
            </div>
          </div>
        )}

        {/* Fallback visual en Mobile cuando solo existe la imagen de fondo/onda */}
        {!heroImageUrl && isFullCoverWave && heroWaveUrl && (
          <div className="relative h-[300px] w-full overflow-hidden sm:h-[360px] lg:hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={heroWaveUrl}
              alt={`${titlePrefix} ${titleHighlight}`}
              className={`h-full w-full object-cover ${
                mobileWavePosition === 'right' ? 'object-[85%_center]' : 'object-[18%_35%]'
              }`}
            />
          </div>
        )}
      </div>
    </section>
  )
}

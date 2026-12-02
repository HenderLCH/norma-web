import React from 'react'
import Link from 'next/link'
import { ArrowRightIcon } from '@/src/styles/icons/icons'

export interface CtaBannerSectionProps {
  titlePrefix: string
  titleHighlight: string
  description: string
  buttonText: string
  buttonUrl: string
  imageUrl?: string
  splitFirstWord?: boolean
}

export function CtaBannerSection({
  titlePrefix,
  titleHighlight,
  description,
  buttonText,
  buttonUrl,
  imageUrl,
  splitFirstWord = false,
}: CtaBannerSectionProps) {
  const prefixWords = (titlePrefix || '').trim().split(/\s+/)
  const shouldSplit = splitFirstWord && prefixWords.length > 1
  const firstLine = shouldSplit ? prefixWords[0] : titlePrefix
  const secondLinePrefix = shouldSplit ? prefixWords.slice(1).join(' ') : ''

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

        <div className="relative z-10 flex flex-col justify-center bg-gradient-to-b from-[#061d54] to-[#00204B] px-6 py-10 lg:h-full lg:w-[50%] lg:bg-none lg:px-14 lg:py-0 xl:w-[600px] xl:pl-[68px]">
          <h2 className="text-[36px] font-bold leading-[1.08] text-white sm:text-[44px] xl:text-[52px] xl:leading-[56px]">
            {shouldSplit ? (
              <>
                <span className="block">{firstLine}</span>
                <span className="block whitespace-nowrap">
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

          <p className="mt-5 max-w-[490px] text-[17px] font-normal leading-[27px] text-white xl:text-[19px] xl:leading-[29px]">
            {description}
          </p>

          <div className="mt-7">
            <Link
              href={buttonUrl || '/#asesoria'}
              className="inline-flex h-[48px] min-w-[197px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#02F4FF] px-6 text-[16px] font-semibold whitespace-nowrap text-[#061D54] shadow-lg transition hover:brightness-105"
            >
              <span>{buttonText}</span>
              <ArrowRightIcon className="h-5 w-5 shrink-0" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

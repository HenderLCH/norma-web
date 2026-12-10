import React from 'react'
import { RichTextBlock } from '@/src/components/shared/richTextBlock'

export interface SplitFeatureSectionProps {
  eyebrow?: string
  title: string
  description: string
  secondaryDescription?: string
  imageUrl: string
  imagePosition?: 'left' | 'right'
  className?: string
}

export function SplitFeatureSection({
  eyebrow,
  title,
  description,
  secondaryDescription,
  imageUrl,
  imagePosition = 'left',
  className = 'py-12',
}: SplitFeatureSectionProps) {
  const isImageRight = imagePosition === 'right'

  return (
    <section className={`mx-auto w-full max-w-[1440px] px-6 lg:px-12 xl:px-[80px] ${className}`}>
      <div className="grid items-center gap-10 lg:grid-cols-2 xl:gap-14">
        <div
          className={`overflow-hidden rounded-[28px] lg:rounded-[40px] ${
            isImageRight ? 'order-1 lg:order-2' : ''
          }`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imageUrl}
            alt={title}
            className="h-[260px] w-full object-cover sm:h-[340px] lg:h-[362px]"
          />
        </div>

        <div
          className={`flex flex-col justify-center ${
            isImageRight ? 'order-2 lg:order-1' : ''
          }`}
        >
          {eyebrow && (
            <span className="text-[16px] font-bold tracking-wide uppercase text-[#061D54] sm:text-[20px]">
              {eyebrow}
            </span>
          )}
          <h2
            className={`${eyebrow ? 'mt-1' : ''} text-[32px] font-bold leading-[1.1] text-[#061D54] sm:text-[40px] xl:text-[48px] xl:leading-[52px]`}
          >
            {title}
          </h2>
          <div className="mt-2.5 h-[5px] w-[40px] rounded-full bg-[#02F4FF]" />
          <RichTextBlock
            text={description}
            className="mt-5 max-w-[609px] text-[17px] font-normal leading-[28px] text-[#141414] sm:text-[19px] sm:leading-[29px]"
          />
          {secondaryDescription && (
            <RichTextBlock
              text={secondaryDescription}
              className="mt-4 max-w-[609px] text-[17px] font-normal leading-[28px] text-[#141414] sm:text-[19px] sm:leading-[29px]"
            />
          )}
        </div>
      </div>
    </section>
  )
}

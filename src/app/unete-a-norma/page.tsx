import React from 'react'
import type { Metadata } from 'next'
import { getJoinPageData } from '@/src/datasource/joinPage'
import { RichTextBlock } from '@/src/components/shared/richTextBlock'
import { generateMetadataObject } from '@/src/components/seo/seoMetadata'
import joinFormConfig from '@/src/config/joinFormConfig.json'
import { JoinNormaForm } from './components/joinNormaForm'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const data = await getJoinPageData()
  if (data.seo) {
    return generateMetadataObject(data.seo)
  }
  return {
    title: joinFormConfig.seo.metaTitle,
    description: joinFormConfig.seo.metaDescription,
  }
}

export default async function UnetePage() {
  const data = await getJoinPageData()

  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-br from-[#061D54] via-[#072C82] to-[#0044C9]">
      {/* Edificio recortado en la esquina inferior izquierda (Desktop) */}
      {data.backgroundImageUrl && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={data.backgroundImageUrl}
          alt=""
          className="pointer-events-none absolute bottom-0 left-0 hidden w-[680px] max-w-[52%] object-contain object-left-bottom lg:block xl:w-[760px]"
        />
      )}

      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-1 items-start gap-8 px-4 pt-10 pb-14 sm:px-6 lg:grid-cols-[0.82fr_1.18fr] lg:gap-10 lg:px-12 lg:pt-14 lg:pb-20 xl:px-[85px]">
        {/* Columna Izquierda: Título Únete a NORMA + subtítulo (desde Backoffice) */}
        <div className="min-w-0 lg:pt-6">
          <h1 className="text-[40px] font-bold leading-[1.04] text-white sm:text-[56px] xl:text-[72px]">
            <span className="block">{data.heroTitleLine1}</span>
            <span className="block text-[#02F4FF]">{data.heroTitleHighlight}</span>
          </h1>
          <div className="mt-3 h-[4px] w-[42px] rounded-full bg-white" />
          <RichTextBlock
            text={data.heroSubtitle}
            linkClassName="[&_a]:underline [&_a]:text-[#02F4FF]"
            className="mt-5 max-w-[440px] text-[16.5px] font-normal leading-[1.55] text-white/95 sm:mt-6 sm:text-[20px]"
          />
        </div>

        {/* Columna Derecha: Tarjeta del Formulario (desde joinFormConfig.json) */}
        <div className="min-w-0 w-full lg:ml-auto lg:max-w-[740px]">
          <JoinNormaForm />
        </div>
      </div>
    </section>
  )
}

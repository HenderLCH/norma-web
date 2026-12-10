import React from 'react'
import Link from 'next/link'
import { getFooterData } from '@/src/datasource/footer'
import { ChatActionLink } from '@/src/components/shared/chatActionLink'
import {
  ArrowRightIcon,
  ClockOutlineIcon,
  LocationOutlineIcon,
  MailOutlineIcon,
} from '@/src/styles/icons/icons'

function normalizeHref(raw?: string): string {
  const value = (raw || '').trim()
  if (!value) return '/'
  if (/^(https?:\/\/|mailto:|tel:)/i.test(value)) return value
  if (value.startsWith('#')) return `/${value}`
  const withSlash = value.startsWith('/') ? value : `/${value}`
  if (withSlash.toLowerCase() === '/inicio') return '/'
  return withSlash
}

export async function Footer() {
  const footerContent = await getFooterData()

  return (
    <footer id="contacto" className="w-full overflow-hidden bg-[#00204B] text-white">
      <div className="mx-auto w-full max-w-[1440px] px-6 pt-8 pb-7 lg:px-10 xl:px-[85px]">
        {/* Fila Principal: 4 Columnas en Desktop (lg+), adaptable sin salirse de pantalla */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[minmax(250px,309px)_1fr_1px_1fr_1px_minmax(260px,314px)] lg:items-start lg:gap-6 xl:gap-9">
          {/* Columna Marca: Logo + Descripción + Redes Sociales */}
          <div className="flex flex-col justify-between">
            <div>
              <div className="h-[96px] w-[260px] max-w-full xl:h-[114px] xl:w-[309px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={footerContent.logoUrl}
                  alt="Logo Footer"
                  className="h-full w-full object-contain object-left"
                />
              </div>

              <p className="mt-3 max-w-[308px] text-justify text-[14px] font-normal leading-[21px] text-[#CDD9EB]">
                {footerContent.aboutText}
              </p>
            </div>

            <div className="mt-7 flex items-center gap-6 xl:mt-[46px] xl:gap-[35px]">
              {footerContent.socialLinks?.map((soc, idx) => (
                <a
                  key={idx}
                  href={soc.url}
                  target="_blank"
                  rel="noreferrer"
                  className="block h-[32px] w-[32px] shrink-0 transition hover:scale-110"
                  aria-label={soc.platform}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={soc.iconUrl}
                    alt={soc.platform}
                    className="h-full w-full object-contain"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Columna 1: Soluciones para ti */}
          <div className="lg:pt-6">
            <h3 className="text-[20px] font-semibold leading-normal text-white xl:text-[22px]">
              {footerContent.col1Title}
            </h3>
            <div className="mt-[2px] h-[5px] w-[40px] rounded-full bg-[#02F4FF]" />
            <ul className="mt-[17px] text-[14px] font-normal text-[#CDD9EB]">
              {footerContent.col1Links?.map((lnk, i) => (
                <li key={i} className="leading-[32px]">
                  <Link href={normalizeHref(lnk.href)} className="transition hover:text-[#02F4FF]">
                    {lnk.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Línea vertical divisoria 1 (solo Desktop) */}
          <div className="hidden h-[171px] w-px self-start bg-[#02F4FF]/30 lg:mt-6 lg:block" />

          {/* Columna 2: Explora NORMA */}
          <div className="lg:pt-6">
            <h3 className="text-[20px] font-semibold leading-normal text-white xl:text-[22px]">
              {footerContent.col2Title}
            </h3>
            <div className="mt-[2px] h-[5px] w-[40px] rounded-full bg-[#02F4FF]" />
            <ul className="mt-[17px] text-[14px] font-normal text-[#CDD9EB]">
              {footerContent.col2Links?.map((lnk, i) => (
                <li key={i} className="leading-[32px]">
                  <Link href={normalizeHref(lnk.href)} className="transition hover:text-[#02F4FF]">
                    {lnk.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Línea vertical divisoria 2 (solo Desktop) */}
          <div className="hidden h-[171px] w-px self-start bg-[#02F4FF]/30 lg:mt-6 lg:block" />

          {/* Columna 3: Contacto + Botón Habla con NORMA */}
          <div className="flex flex-col justify-between lg:pt-6">
            <div>
              <h3 className="text-[20px] font-semibold leading-normal text-white xl:text-[22px]">
                {footerContent.contactTitle}
              </h3>
              <div className="mt-[2px] h-[5px] w-[40px] rounded-full bg-[#02F4FF]" />

              <ul className="mt-[18px] space-y-[10px] text-[14px] font-normal text-[#CDD9EB]">
                <li className="flex items-center gap-[8px] leading-[21px]">
                  <span className="flex w-[21px] shrink-0 justify-center">
                    <MailOutlineIcon />
                  </span>
                  <span className="break-all sm:break-normal">{footerContent.contactEmail}</span>
                </li>
                <li className="flex items-center gap-[8px] leading-[21px]">
                  <span className="flex w-[21px] shrink-0 justify-center">
                    <ClockOutlineIcon />
                  </span>
                  <span>{footerContent.businessHours}</span>
                </li>
                <li className="flex items-start gap-[8px] leading-[21px]">
                  <span className="mt-[1px] flex w-[21px] shrink-0 justify-center">
                    <LocationOutlineIcon />
                  </span>
                  <span>
                    <span className="block">{footerContent.officeAddressLine1}</span>
                    <span className="block">{footerContent.officeAddressLine2}</span>
                  </span>
                </li>
              </ul>
            </div>

            <div className="mt-6">
              <ChatActionLink
                href={normalizeHref(footerContent.ctaButtonUrl)}
                label={footerContent.ctaButtonText}
                className="inline-flex h-[48px] w-[235px] max-w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#02F4FF] px-6 text-[16px] font-semibold whitespace-nowrap text-[#061D54] transition hover:brightness-105"
              >
                <span>{footerContent.ctaButtonText}</span>
                <ArrowRightIcon className="h-5 w-5 shrink-0" />
              </ChatActionLink>
            </div>
          </div>
        </div>

        {/* Separador horizontal inferior */}
        <div className="mt-8 h-px w-full bg-[#02F4FF]/30" />

        {/* Copyright y Enlaces Legales */}
        <div className="mt-6 flex flex-col justify-between gap-3 text-[14px] font-normal text-white sm:flex-row sm:items-center">
          <p>{footerContent.copyrightText}</p>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 sm:justify-end">
            <Link href="/politica-de-cookies" className="transition hover:text-[#02F4FF]">
              Política de cookies
            </Link>
            <span aria-hidden="true" className="text-[#02F4FF]/50">
              |
            </span>
            <Link href="/politica-de-privacidad" className="transition hover:text-[#02F4FF]">
              Política de privacidad
            </Link>
            <span aria-hidden="true" className="text-[#02F4FF]/50">
              |
            </span>
            <Link href="/terminos-y-condiciones" className="transition hover:text-[#02F4FF]">
              Términos y condiciones
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

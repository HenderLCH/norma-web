import React from 'react'
import { getFooterData } from '@/src/datasource/footer'
import {
  ArrowRightIcon,
  ClockOutlineIcon,
  LocationOutlineIcon,
  MailOutlineIcon,
} from '@/src/styles/icons/icons'

export async function Footer() {
  const footerContent = await getFooterData()

  return (
    <footer id="contacto" className="w-full bg-[#00204B] text-white">
      {/* Layout Desktop exacto del Figma (1440 x 381 px) */}
      <div className="relative mx-auto hidden h-[381px] w-full max-w-[1440px] lg:block">
        {/* Logo (left: 85px, top: 24px, w: 309px, h: 114px) */}
        <div className="absolute top-[24px] left-[85px] h-[114px] w-[309px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={footerContent.logoUrl}
            alt="Logo Footer"
            className="h-full w-full object-cover"
          />
        </div>

        {/* Descripción justificada (left: 85px, top: 151px, w: 308px, text: 14px #CDD9EB) */}
        <p className="absolute top-[151px] left-[85px] w-[308px] text-justify text-[14px] font-normal leading-[21px] text-[#CDD9EB]">
          {footerContent.aboutText}
        </p>

        {/* Redes Sociales (left: 85px, top: 239px, 5 iconos de 32x32 separados 35px -> 67px de centro a centro: 85, 152, 219, 286, 353) */}
        <div className="absolute top-[239px] left-[85px] flex items-center gap-[35px]">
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

        {/* Columna 1: Soluciones para ti (left: 505px, top: 48px, w: 213px) */}
        <div className="absolute top-[48px] left-[505px] w-[213px]">
          <h3 className="text-[22px] font-semibold leading-normal text-white">
            {footerContent.col1Title}
          </h3>
          <div className="mt-[2px] h-[5px] w-[40px] rounded-full bg-[#02F4FF]" />
          <ul className="mt-[17px] text-[14px] font-normal text-[#CDD9EB]">
            {footerContent.col1Links?.map((lnk, i) => (
              <li key={i} className="leading-[32px]">
                <a href={lnk.href} className="transition hover:text-[#02F4FF]">
                  {lnk.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Línea vertical divisoria 1 (left: 760px, top: 48px, h: 171px) */}
        <div className="absolute top-[48px] left-[760px] h-[171px] w-px bg-[#02F4FF]/30" />

        {/* Columna 2: Explora NORMA (left: 799px, top: 48px, w: 213px) */}
        <div className="absolute top-[48px] left-[799px] w-[213px]">
          <h3 className="text-[22px] font-semibold leading-normal text-white">
            {footerContent.col2Title}
          </h3>
          <div className="mt-[2px] h-[5px] w-[40px] rounded-full bg-[#02F4FF]" />
          <ul className="mt-[17px] text-[14px] font-normal text-[#CDD9EB]">
            {footerContent.col2Links?.map((lnk, i) => (
              <li key={i} className="leading-[32px]">
                <a href={lnk.href} className="transition hover:text-[#02F4FF]">
                  {lnk.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Línea vertical divisoria 2 (left: 1026px, top: 48px, h: 171px) */}
        <div className="absolute top-[48px] left-[1026px] h-[171px] w-px bg-[#02F4FF]/30" />

        {/* Columna 3: Contacto (left: 1068px, top: 48px, w: 314px) */}
        <div className="absolute top-[48px] left-[1068px] w-[314px]">
          <h3 className="text-[22px] font-semibold leading-normal text-white">
            {footerContent.contactTitle}
          </h3>
          <div className="mt-[2px] h-[5px] w-[40px] rounded-full bg-[#02F4FF]" />

          <ul className="mt-[18px] space-y-[10px] text-[14px] font-normal text-[#CDD9EB]">
            <li className="flex items-center gap-[8px] leading-[21px]">
              <span className="flex w-[21px] shrink-0 justify-center">
                <MailOutlineIcon />
              </span>
              <span>{footerContent.contactEmail}</span>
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

        {/* Botón Habla con NORMA (left: 1068px, top: 239px — alineado exactamente con los iconos sociales!) */}
        <a
          href={footerContent.ctaButtonUrl}
          className="absolute top-[239px] left-[1068px] inline-flex h-[48px] w-[235px] items-center justify-center gap-2 rounded-full bg-[#02F4FF] px-6 text-[16px] font-semibold whitespace-nowrap text-[#061D54] transition hover:brightness-105"
        >
          <span>{footerContent.ctaButtonText}</span>
          <ArrowRightIcon className="h-5 w-5 shrink-0" />
        </a>

        {/* Separador horizontal inferior (left: 20px, top: 303px, w: 1400px, h: 1px) */}
        <div className="absolute top-[303px] left-[20px] h-px w-[1400px] bg-[#02F4FF]/30" />

        {/* Copyright (left: 85px, top: 332px) */}
        <p className="absolute top-[332px] left-[85px] text-[14px] font-normal text-white">
          {footerContent.copyrightText}
        </p>

        {/* Enlaces legales (right-aligned a left: 1345px, top: 332px) */}
        <p className="absolute top-[332px] right-[95px] whitespace-pre-wrap text-right text-[14px] font-normal text-white">
          {footerContent.legalLinksText}
        </p>
      </div>

      {/* Layout Responsive Móvil / Tablet (<1024px) */}
      <div className="mx-auto max-w-[1440px] px-6 py-10 lg:hidden">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <div className="h-[114px] w-[309px] max-w-full">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={footerContent.logoUrl}
                alt="Logo Footer"
                className="h-full w-full object-contain object-left"
              />
            </div>
            <p className="mt-3 max-w-[308px] text-justify text-[14px] text-[#CDD9EB]">
              {footerContent.aboutText}
            </p>
            <div className="mt-6 flex items-center gap-6">
              {footerContent.socialLinks?.map((soc, idx) => (
                <a
                  key={idx}
                  href={soc.url}
                  target="_blank"
                  rel="noreferrer"
                  className="block h-[32px] w-[32px]"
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

          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              <h3 className="text-[22px] font-semibold text-white">{footerContent.col1Title}</h3>
              <div className="mt-1 h-[5px] w-[40px] rounded-full bg-[#02F4FF]" />
              <ul className="mt-4 text-[14px] text-[#CDD9EB]">
                {footerContent.col1Links?.map((lnk, i) => (
                  <li key={i} className="leading-[32px]">
                    <a href={lnk.href}>{lnk.label}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[22px] font-semibold text-white">{footerContent.col2Title}</h3>
              <div className="mt-1 h-[5px] w-[40px] rounded-full bg-[#02F4FF]" />
              <ul className="mt-4 text-[14px] text-[#CDD9EB]">
                {footerContent.col2Links?.map((lnk, i) => (
                  <li key={i} className="leading-[32px]">
                    <a href={lnk.href}>{lnk.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-[22px] font-semibold text-white">{footerContent.contactTitle}</h3>
            <div className="mt-1 h-[5px] w-[40px] rounded-full bg-[#02F4FF]" />
            <ul className="mt-4 space-y-2.5 text-[14px] text-[#CDD9EB]">
              <li className="flex items-center gap-2">
                <MailOutlineIcon />
                <span>{footerContent.contactEmail}</span>
              </li>
              <li className="flex items-center gap-2">
                <ClockOutlineIcon />
                <span>{footerContent.businessHours}</span>
              </li>
              <li className="flex items-start gap-2">
                <LocationOutlineIcon />
                <span>
                  <span className="block">{footerContent.officeAddressLine1}</span>
                  <span className="block">{footerContent.officeAddressLine2}</span>
                </span>
              </li>
            </ul>
            <a
              href={footerContent.ctaButtonUrl}
              className="mt-6 inline-flex h-[48px] w-[235px] items-center justify-center gap-2 rounded-full bg-[#02F4FF] px-6 text-[16px] font-semibold text-[#061D54]"
            >
              <span>{footerContent.ctaButtonText}</span>
              <ArrowRightIcon className="h-5 w-5" />
            </a>
          </div>
        </div>

        <div className="mt-8 h-px w-full bg-[#02F4FF]/30" />
        <div className="mt-6 flex flex-col justify-between gap-3 text-[14px] text-white sm:flex-row">
          <p>{footerContent.copyrightText}</p>
          <p className="whitespace-pre-wrap">{footerContent.legalLinksText}</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

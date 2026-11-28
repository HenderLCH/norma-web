import React from 'react'
import { getHeaderData } from '@/src/datasource/header'
import { ArrowRightIcon } from '@/src/styles/icons/icons'
import { MobileMenu } from './mobileMenu'

export async function NavBar() {
  const headerNav = await getHeaderData()

  return (
    <header className="sticky top-0 z-50 w-full bg-gradient-to-l from-[#0d40ba] via-[#061d54] via-[52.88%] to-[#061d54]">
      <div className="mx-auto flex h-[88px] max-w-[1440px] items-center justify-between px-6 lg:h-[113px] lg:px-[63px]">
        <a
          href="#inicio"
          className="relative block h-[60px] w-[170px] shrink-0 lg:h-[84px] lg:w-[226px]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={headerNav.logoUrl}
            alt="Logo"
            className="h-full w-full object-contain object-left"
          />
        </a>

        <nav className="hidden items-center gap-[45px] lg:flex">
          {headerNav.navLinks?.map((lnk, idx) => (
            <a
              key={idx}
              href={lnk.href}
              className="relative py-2 text-[16px] font-semibold text-white transition hover:text-[#02F4FF]"
            >
              {lnk.label}
              {lnk.active && (
                <span className="absolute -bottom-0.5 left-0 h-[5px] w-[42px] rounded-full bg-[#02F4FF]" />
              )}
            </a>
          ))}
        </nav>

        <a
          href={headerNav.ctaButtonUrl}
          className="hidden h-[48px] min-w-[235px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#02F4FF] px-6 text-[16px] font-semibold whitespace-nowrap text-[#061D54] transition hover:brightness-105 lg:inline-flex"
        >
          <span>{headerNav.ctaButtonText}</span>
          <ArrowRightIcon className="h-5 w-5 shrink-0" />
        </a>

        <MobileMenu headerNav={headerNav} />
      </div>
    </header>
  )
}

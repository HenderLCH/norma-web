import React from 'react'
import { NavBar } from './appbar/navbar/navbar'
import Footer from './footer/footer'
import { ScrollToTopButton } from './scrollToTopButton'
import { CookieConsentModal } from './cookieConsentModal'
import { NormaChatWidget } from './normaChatWidget'
import { PwaInstallBanner } from './pwaInstallBanner'

export function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div id="inicio" className="relative flex min-h-screen w-full flex-col overflow-x-clip bg-white text-[#141414]">
      <NavBar />
      <main className="flex w-full flex-1 flex-col items-center overflow-x-hidden">
        {children}
      </main>
      <ScrollToTopButton />
      <Footer />
      <CookieConsentModal />
      <PwaInstallBanner />
      <NormaChatWidget />
    </div>
  )
}

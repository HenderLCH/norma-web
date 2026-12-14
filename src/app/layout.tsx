import React from 'react'
import type { Metadata, Viewport } from 'next'
import { cookies } from 'next/headers'
import { Poppins } from 'next/font/google'
import { SiteLayout } from '@/src/components/layout/siteLayout'
import { PwaRegister } from '@/src/components/layout/pwaRegister'
import launchCountdownConfig from '@/src/config/launchCountdownConfig.json'
import { LaunchCountdownView } from './components/launchCountdownView'
import './globals.css'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
})

export const viewport: Viewport = {
  themeColor: '#061D54',
  width: 'device-width',
  initialScale: 1,
}

export const metadata: Metadata = {
  applicationName: 'NORMA',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'NORMA',
  },
  formatDetection: {
    telephone: false,
  },
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies()
  const effectiveCookieName = `${launchCountdownConfig.cookieName}_${launchCountdownConfig.mode}`
  const isCompletedCookie = cookieStore.get(effectiveCookieName)?.value === '1'
  const isDatePassed =
    launchCountdownConfig.mode === 'date' &&
    Date.now() >= Date.parse(launchCountdownConfig.targetDateIso)

  const showLaunchGate =
    launchCountdownConfig.enabled && !isCompletedCookie && !isDatePassed

  return (
    <html lang="es" className={poppins.variable}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();window.__normaInstallPrompt=e;});",
          }}
        />
      </head>
      <body className="min-h-screen bg-white font-['Poppins',sans-serif] text-[#141414] antialiased selection:bg-[#02F4FF] selection:text-[#00204B]">
        <PwaRegister />
        {showLaunchGate ? <LaunchCountdownView /> : <SiteLayout>{children}</SiteLayout>}
      </body>
    </html>
  )
}

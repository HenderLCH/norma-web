import React from 'react'
import { Poppins } from 'next/font/google'
import { SiteLayout } from '@/src/components/layout/siteLayout'
import './globals.css'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
})

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={poppins.variable}>
      <body className="min-h-screen bg-white font-['Poppins',sans-serif] text-[#141414] antialiased selection:bg-[#02F4FF] selection:text-[#00204B]">
        <SiteLayout>{children}</SiteLayout>
      </body>
    </html>
  )
}

import React from 'react'
import { getHeaderData } from '@/src/datasource/header'
import { NavClient } from './mobileMenu'

export async function NavBar() {
  const headerNav = await getHeaderData()

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#02F4FF]/30 bg-white shadow-[0_2px_12px_rgba(0,32,75,0.06)]">
      <NavClient headerNav={headerNav} />
    </header>
  )
}

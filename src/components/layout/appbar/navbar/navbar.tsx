import React from 'react'
import { getHeaderData } from '@/src/datasource/header'
import { NavClient } from './mobileMenu'

export async function NavBar() {
  const headerNav = await getHeaderData()

  return (
    <header className="sticky top-0 z-50 w-full bg-gradient-to-l from-[#0d40ba] via-[#061d54] via-[52.88%] to-[#061d54]">
      <NavClient headerNav={headerNav} />
    </header>
  )
}

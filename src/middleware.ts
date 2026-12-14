import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import launchConfig from '@/src/config/launchCountdownConfig.json'

export function middleware(request: NextRequest) {
  if (!launchConfig.enabled) {
    return NextResponse.next()
  }

  const effectiveCookieName = `${launchConfig.cookieName}_${launchConfig.mode}`

  if (request.nextUrl.searchParams.get('reset-timer') === '1') {
    const url = request.nextUrl.clone()
    url.pathname = '/'
    url.search = ''
    const res = NextResponse.redirect(url)
    res.cookies.delete(effectiveCookieName)
    return res
  }

  const isCompletedCookie = request.cookies.get(effectiveCookieName)?.value === '1'
  const isDatePassed =
    launchConfig.mode === 'date' && Date.now() >= Date.parse(launchConfig.targetDateIso)

  if (isCompletedCookie || isDatePassed) {
    return NextResponse.next()
  }

  const { pathname } = request.nextUrl
  if (pathname !== '/') {
    const url = request.nextUrl.clone()
    url.pathname = '/'
    url.search = ''
    return NextResponse.redirect(url)
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|favicon.png|icon.png|apple-icon.png|manifest.webmanifest|sw.js|icons|images|api).*)',
  ],
}

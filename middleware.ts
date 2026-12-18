import { NextResponse, type NextRequest } from 'next/server.js'

const BLOCKED_COUNTRIES = new Set([
  'IN', 'PK',
  // Africa
  'DZ', 'AO', 'BJ', 'BW', 'BF', 'BI', 'CV', 'CM', 'CF', 'TD',
  'KM', 'CG', 'CD', 'CI', 'DJ', 'EG', 'GQ', 'ER', 'SZ', 'ET',
  'GA', 'GM', 'GH', 'GN', 'GW', 'KE', 'LS', 'LR', 'LY', 'MG',
  'MW', 'ML', 'MR', 'MU', 'MA', 'MZ', 'NA', 'NE', 'NG', 'RW',
  'ST', 'SN', 'SL', 'SO', 'SS', 'SD', 'TZ', 'TG', 'TN',
  'UG', 'ZM', 'ZW',
])

export function middleware(request: NextRequest) {
  const country = request.geo?.country ?? ''

  if (BLOCKED_COUNTRIES.has(country)) {
    return new NextResponse(null, { status: 403 })
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|llms.txt|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|css|js|woff2?)$).*)',
  ],
}

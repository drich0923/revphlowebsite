import { NextResponse, type NextRequest } from 'next/server.js'

const BLOCKED_COUNTRIES = new Set([
  'IN', 'PK',
  // Africa (all 54 countries)
  'DZ', 'AO', 'BJ', 'BW', 'BF', 'BI', 'CV', 'CM', 'CF', 'TD',
  'KM', 'CG', 'CD', 'CI', 'DJ', 'EG', 'GQ', 'ER', 'SZ', 'ET',
  'GA', 'GM', 'GH', 'GN', 'GW', 'KE', 'LS', 'LR', 'LY', 'MG',
  'MW', 'ML', 'MR', 'MU', 'MA', 'MZ', 'NA', 'NE', 'NG', 'RW',
  'ST', 'SN', 'SL', 'SO', 'ZA', 'SS', 'SD', 'TZ', 'TG', 'TN',
  'UG', 'ZM', 'ZW',
])

// South African buyers need the checkout, its legal links and its page assets.
function isAgencyCheckoutRequest(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl
  if (request.method === 'POST') return pathname === '/api/firstpromoter/signup'
  if (request.method !== 'GET' && request.method !== 'HEAD') return false

  return pathname === '/agency-checkout' ||
    pathname === '/terms-of-service' ||
    pathname === '/privacy-policy' ||
    pathname === '/favicon.ico' ||
    pathname === '/logo.png' ||
    (pathname === '/_next/image' && searchParams.get('url') === '/logo.png') ||
    pathname.startsWith('/_next/static/')
}

export function middleware(request: NextRequest) {
  const country = request.geo?.country ?? ''

  if (country === 'ZA' && isAgencyCheckoutRequest(request)) {
    return NextResponse.next()
  }

  if (BLOCKED_COUNTRIES.has(country)) {
    return new NextResponse(null, { status: 403 })
  }

  return NextResponse.next()
}

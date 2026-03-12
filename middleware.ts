// middleware.ts

import { NextResponse, type NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Cek apakah ada session cookie dari Supabase
  const hasSession = request.cookies.getAll().some(
    cookie => cookie.name.startsWith('sb-') && cookie.name.endsWith('-auth-token')
  )

  // Di halaman login
  if (pathname === '/admin/login') {
    // Sudah ada session → ke dashboard
    if (hasSession) {
      return NextResponse.redirect(new URL('/admin/dashboard', request.url))
    }
    // Belum ada session → tampilkan login
    return NextResponse.next()
  }

  // Di halaman admin lainnya
  if (pathname.startsWith('/admin')) {
    // Belum ada session → ke login
    if (!hasSession) {
      return NextResponse.redirect(new URL('/admin/login', request.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*'],
}
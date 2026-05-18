// Middleware raíz de Next.js — protección de rutas con NextAuth v5.
// Se ejecuta en el Edge Runtime antes de cada request.

import { auth } from '@/lib/auth'
import { NextResponse } from 'next/server'

// Rutas que no requieren autenticación
const PUBLIC_PATHS = ['/login']
// Rutas de la API de NextAuth (siempre públicas)
const AUTH_API_PREFIX = '/api/auth'

export default auth((req) => {
  const { nextUrl } = req
  const isLoggedIn   = !!req.auth
  const pathname     = nextUrl.pathname

  // Siempre permitir rutas de NextAuth
  if (pathname.startsWith(AUTH_API_PREFIX)) {
    return NextResponse.next()
  }

  const isPublic  = PUBLIC_PATHS.some(p => pathname === p || pathname.startsWith(p + '/'))
  const isApiRoute = pathname.startsWith('/api/v1')

  // ── Usuario NO autenticado ──────────────────────────────────────────────────
  if (!isLoggedIn) {
    if (isPublic) return NextResponse.next()

    // APIs privadas → 401
    if (isApiRoute) {
      return NextResponse.json(
        { success: false, error: 'No autorizado. Inicia sesión para continuar.' },
        { status: 401 }
      )
    }

    // Páginas privadas → redirigir al login con callbackUrl
    const loginUrl = new URL('/login', req.url)
    loginUrl.searchParams.set('callbackUrl', pathname)
    return NextResponse.redirect(loginUrl)
  }

  // ── Usuario autenticado en ruta pública → redirigir al dashboard ───────────
  if (isLoggedIn && isPublic) {
    return NextResponse.redirect(new URL('/', req.url))
  }

  return NextResponse.next()
})

export const config = {
  // Excluir archivos estáticos, imágenes y favicon
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|public|fonts).*)',
  ],
}

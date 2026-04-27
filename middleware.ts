import { createServerClient, type CookieOptions } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  let response = NextResponse.next({
    request: { headers: request.headers },
  })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) { return request.cookies.get(name)?.value },
        set(name: string, value: string, options: CookieOptions) {
          request.cookies.set({ name, value, ...options })
          response = NextResponse.next({ request: { headers: request.headers } })
          response.cookies.set({ name, value, ...options })
        },
        remove(name: string, options: CookieOptions) {
          request.cookies.set({ name, value: '', ...options })
          response = NextResponse.next({ request: { headers: request.headers } })
          response.cookies.set({ name, value: '', ...options })
        },
      },
    }
  )

  // 1. Get the user session
  const { data: { user } } = await supabase.auth.getUser()
  const path = request.nextUrl.pathname;

  // 2. Define Public Pages (The Whitelist)
  // These are pages a user CAN see even if they are NOT logged in
  const isPublicPage = path === '/login' || 
                       path === '/signup' || 
                       path === '/onboarding' ||
                       path.startsWith('/auth');

  // 3. Define Assets (Images/Styles)
  const isAsset = path.startsWith('/_next') || 
                  path.includes('/api/') ||
                  path.includes('favicon.ico');

  // --- REDIRECT LOGIC ---

  // A. If NO user and trying to access a PRIVATE page -> Send to Onboarding
  if (!user && !isPublicPage && !isAsset) {
    return NextResponse.redirect(new URL('/onboarding', request.url))
  }

  // B. If user IS logged in and tries to go to Login/Signup/Onboarding -> Send to Home
  if (user && isPublicPage) {
    return NextResponse.redirect(new URL('/', request.url))
  }

  return response
}

export const config = {
  // Matches everything except static files
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
}

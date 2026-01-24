import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { jwtVerify } from 'jose'

const protectedPaths = ['/api/articles/upload', '/dashboard', '/api/auth/me', '/api/dashboard/stats']

export async function middleware(req: NextRequest) {
    const { pathname } = req.nextUrl

    if (!protectedPaths.some(path => pathname.startsWith(path))) {
        return NextResponse.next()
    }

    const token = req.cookies.get('token')?.value

    const handleUnauthorized = () => {

        if (pathname.startsWith('/api')) {
            return NextResponse.json(
                { error: 'unauthorized access' },
                { status: 401 }
            )
        }

        return NextResponse.redirect(new URL('/error-401', req.url))
    }

    if (!token) {
        return handleUnauthorized()
    }

    try {
        const secret = new TextEncoder().encode(process.env.JWT_SECRET!)
        const { payload } = await jwtVerify(token, secret)

        if (!payload?.userId) {
            return handleUnauthorized()
        }

        const requestHeaders = new Headers(req.headers)
        requestHeaders.set('user-id', String(payload.userId))

        return NextResponse.next({
            request: {
                headers: requestHeaders
            }
        })

    } catch (err) {
        return handleUnauthorized()
    }
}

export const config = {
    matcher: [
        '/api/articles/upload/:path*',
        '/dashboard/:path*',
        '/api/auth/me/:path*',
        '/api/dashboard/stats/:path*'
    ],
}
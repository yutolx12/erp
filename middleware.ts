import { NextRequest, NextResponse } from 'next/server'
import jwt from 'jsonwebtoken'

const JWT_SECRET = process.env.JWT_SECRET || 'change-me'

// Map route prefixes (or exact) to required roles. Empty array = any authenticated user.
const routeRoleMap: Array<{ match: (path: string) => boolean; roles: string[] }> = [
  { match: (p) => p.startsWith('/api/v1/auth'), roles: [] },
  { match: (p) => p.startsWith('/api/v1/users'), roles: ['ADMIN'] },
  { match: (p) => p.startsWith('/api/v1/employees'), roles: ['ADMIN', 'MANAGER'] },
  { match: (p) => p.startsWith('/api/v1/materials'), roles: ['ADMIN', 'MANAGER', 'STAFF'] },
  { match: (p) => p.startsWith('/api/v1/production'), roles: ['ADMIN', 'MANAGER', 'STAFF'] },
  { match: (p) => p.startsWith('/api/v1/products'), roles: ['ADMIN', 'MANAGER', 'STAFF'] },
  { match: (p) => p.startsWith('/api/v1/reports'), roles: ['ADMIN', 'MANAGER'] },
  { match: (p) => p.startsWith('/api/v1/shipments'), roles: ['ADMIN'] }
]

function findRequiredRoles(path: string) {
  for (const r of routeRoleMap) {
    if (r.match(path)) return r.roles
  }
  return []
}

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl
  if (!pathname.startsWith('/api/v1/')) return NextResponse.next()

  if (pathname.startsWith('/api/v1/auth')) {
    return NextResponse.next()
  }

  const requiredRoles = findRequiredRoles(pathname)

  const auth = req.headers.get('authorization')
  if (!auth?.startsWith('Bearer ')) return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 })
  const token = auth.split(' ')[1]
  try {
    const payload: any = jwt.verify(token, JWT_SECRET)
    const userRoles: string[] = (payload.roles || []).map(String)
    // If route requires roles, ensure intersection
    if (requiredRoles.length > 0) {
      const allowed = requiredRoles.some((r) => userRoles.includes(r))
      if (!allowed) return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 })
    }
    // allow request
    return NextResponse.next()
  } catch (err) {
    return NextResponse.json({ success: false, message: 'Invalid token' }, { status: 401 })
  }
}

export const config = {
  matcher: ['/api/v1/:path*']
}

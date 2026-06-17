import { NextRequest, NextResponse } from 'next/server'
import { requireAuth } from './auth'

/**
 * Enforce that the request is authenticated and has at least one of the required roles.
 * Returns null when OK; otherwise returns a NextResponse (401 or 403) to return from the route handler.
 */
export async function enforceRoles(req: NextRequest | Request, roles: string[]) {
  // adapt to NextRequest or Request
  const nextReq = req as NextRequest
  const user = await requireAuth(nextReq)
  if (!user) return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 })
  const userRoles = (user.roles || []).map((r: any) => r.role?.name)
  const allowed = roles.length === 0 || roles.some((r) => userRoles.includes(r))
  if (!allowed) return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 })
  return null
}

/**
 * Helper to check roles server-side within API route handlers.
 * Usage:
 * const res = await enforceRoles(req, ['ADMIN'])
 * if (res) return res
 */

export function hasRoleSync(user: any, roles: string[] = []) {
  if (!user) return false
  const userRoles = (user.roles || []).map((r: any) => r.role?.name)
  return roles.some((r) => userRoles.includes(r))
}

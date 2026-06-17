import { NextResponse } from 'next/server'
import * as service from '../../../../src/modules/users/service'
import { createUserSchema } from '../../../../src/modules/users/schemas'
import { requireAuth } from '../../../../src/infrastructure/middleware/auth'
import { hasRole } from '../../../../src/infrastructure/middleware/rbac'

export async function GET(req: Request) {
  const user = await requireAuth(new Request(req.url, { headers: req.headers }))
  if (!user) return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 })
  if (!hasRole(user, ['ADMIN', 'MANAGER'])) return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 })
  const url = new URL(req.url)
  const skip = Number(url.searchParams.get('skip') || 0)
  const take = Number(url.searchParams.get('take') || 50)
  const data = await service.listUsers({ skip, take })
  return NextResponse.json({ success: true, message: 'Users retrieved', data })
}

export async function POST(req: Request) {
  const user = await requireAuth(new Request(req.url, { headers: req.headers }))
  if (!user) return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 })
  if (!hasRole(user, ['ADMIN'])) return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 })
  const body = await req.json()
  const parsed = createUserSchema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ success: false, message: 'Validation Error', errors: parsed.error.errors }, { status: 400 })
  try {
    const created = await service.createUser(parsed.data)
    return NextResponse.json({ success: true, message: 'User created', data: created }, { status: 201 })
  } catch (err: any) {
    return NextResponse.json({ success: false, message: err.message }, { status: 400 })
  }
}

import { NextResponse } from 'next/server'
import * as service from '../../../../../../src/modules/users/service'
import { updateUserSchema } from '../../../../../../src/modules/users/schemas'
import { requireAuth } from '../../../../../../src/infrastructure/middleware/auth'
import { hasRole } from '../../../../../../src/infrastructure/middleware/rbac'

export async function GET(req: Request, { params }: { params: { id: string } }) {
  const userReq = await requireAuth(new Request(req.url, { headers: req.headers }))
  if (!userReq) return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 })
  const { id } = params
  try {
    // ADMIN/MANAGER can view any; STAFF can only view own
    if (!hasRole(userReq, ['ADMIN', 'MANAGER']) && userReq.id !== id) return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 })
    const data = await service.getUser(id)
    return NextResponse.json({ success: true, message: 'User retrieved', data })
  } catch (err: any) {
    return NextResponse.json({ success: false, message: err.message }, { status: 404 })
  }
}

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  const userReq = await requireAuth(new Request(req.url, { headers: req.headers }))
  if (!userReq) return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 })
  const { id } = params
  const body = await req.json()
  const parsed = updateUserSchema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ success: false, message: 'Validation Error', errors: parsed.error.errors }, { status: 400 })
  try {
    // STAFF can only update own basic info
    if (!hasRole(userReq, ['ADMIN']) && userReq.id !== id) return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 })
    const updated = await service.updateUser(id, parsed.data)
    return NextResponse.json({ success: true, message: 'User updated', data: updated })
  } catch (err: any) {
    return NextResponse.json({ success: false, message: err.message }, { status: 400 })
  }
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  const userReq = await requireAuth(new Request(req.url, { headers: req.headers }))
  if (!userReq) return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 })
  if (!hasRole(userReq, ['ADMIN'])) return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 })
  const { id } = params
  try {
    await service.deleteUser(id)
    return NextResponse.json({ success: true, message: 'User deleted' })
  } catch (err: any) {
    return NextResponse.json({ success: false, message: err.message }, { status: 400 })
  }
}

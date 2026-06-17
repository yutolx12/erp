import { NextResponse } from 'next/server'
import * as service from '../../../../../src/modules/inventory/service'
import { updateMaterialSchema } from '../../../../../src/modules/inventory/schemas'
import { requireAuth } from '../../../../../src/infrastructure/middleware/auth'
import { hasRole } from '../../../../../src/infrastructure/middleware/rbac'

export async function GET(req: Request, { params }: { params: { id: string } }) {
  const userReq = await requireAuth(new Request(req.url, { headers: req.headers }))
  if (!userReq) return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 })
  try {
    const m = await service.getMaterial(params.id)
    return NextResponse.json({ success: true, message: 'Material retrieved', data: m })
  } catch (err: any) {
    return NextResponse.json({ success: false, message: err.message }, { status: 404 })
  }
}

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  const userReq = await requireAuth(new Request(req.url, { headers: req.headers }))
  if (!userReq) return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 })
  if (!hasRole(userReq, ['ADMIN'])) return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 })
  const body = await req.json()
  const parsed = updateMaterialSchema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ success: false, message: 'Validation Error', errors: parsed.error.errors }, { status: 400 })
  try {
    const updated = await service.updateMaterial(params.id, parsed.data, userReq.id)
    return NextResponse.json({ success: true, message: 'Material updated', data: updated })
  } catch (err: any) {
    return NextResponse.json({ success: false, message: err.message }, { status: 400 })
  }
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  const userReq = await requireAuth(new Request(req.url, { headers: req.headers }))
  if (!userReq) return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 })
  if (!hasRole(userReq, ['ADMIN'])) return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 })
  try {
    await service.deleteMaterial(params.id, userReq.id)
    return NextResponse.json({ success: true, message: 'Material deleted' })
  } catch (err: any) {
    return NextResponse.json({ success: false, message: err.message }, { status: 400 })
  }
}

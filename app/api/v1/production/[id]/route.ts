import { NextResponse } from 'next/server'
import * as service from '../../../../../src/modules/production/service'
import { updateProductionOrderSchema, productionResultSchema } from '../../../../../src/modules/production/schemas'
import { requireAuth } from '../../../../../src/infrastructure/middleware/auth'
import { hasRole } from '../../../../../src/infrastructure/middleware/rbac'

export async function GET(req: Request, { params }: { params: { id: string } }) {
  const userReq = await requireAuth(new Request(req.url, { headers: req.headers }))
  if (!userReq) return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 })
  try {
    const order = await service.getOrder(params.id)
    // STAFF may view only assigned
    if (!hasRole(userReq, ['ADMIN', 'MANAGER']) && userReq.id !== order.assignedStaff) return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 })
    return NextResponse.json({ success: true, message: 'Order retrieved', data: order })
  } catch (err: any) {
    return NextResponse.json({ success: false, message: err.message }, { status: 404 })
  }
}

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  const userReq = await requireAuth(new Request(req.url, { headers: req.headers }))
  if (!userReq) return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 })
  const body = await req.json()
  const parsed = updateProductionOrderSchema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ success: false, message: 'Validation Error', errors: parsed.error.errors }, { status: 400 })
  try {
    if (!hasRole(userReq, ['ADMIN'])) return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 })
    const updated = await service.updateOrder(params.id, parsed.data, userReq.id)
    return NextResponse.json({ success: true, message: 'Order updated', data: updated })
  } catch (err: any) {
    return NextResponse.json({ success: false, message: err.message }, { status: 400 })
  }
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  const userReq = await requireAuth(new Request(req.url, { headers: req.headers }))
  if (!userReq) return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 })
  if (!hasRole(userReq, ['ADMIN'])) return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 })
  try {
    await service.deleteOrder(params.id)
    return NextResponse.json({ success: true, message: 'Order deleted' })
  } catch (err: any) {
    return NextResponse.json({ success: false, message: err.message }, { status: 400 })
  }
}

export async function POST(req: Request, { params }: { params: { id: string } }) {
  // Use POST to /result: record production result
  const userReq = await requireAuth(new Request(req.url, { headers: req.headers }))
  if (!userReq) return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 })
  // STAFF and ADMIN can record result
  if (!hasRole(userReq, ['ADMIN', 'STAFF'])) return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 })
  const body = await req.json()
  const parsed = productionResultSchema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ success: false, message: 'Validation Error', errors: parsed.error.errors }, { status: 400 })
  try {
    const res = await service.recordResult(params.id, parsed.data, userReq.id)
    return NextResponse.json({ success: true, message: 'Production result recorded', data: res })
  } catch (err: any) {
    return NextResponse.json({ success: false, message: err.message }, { status: 400 })
  }
}

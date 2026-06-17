import { NextResponse } from 'next/server'
import * as service from '../../../../../src/modules/products/service'
import { updateProductSchema, stockMovementSchema } from '../../../../../src/modules/products/schemas'
import { requireAuth } from '../../../../../src/infrastructure/middleware/auth'
import { hasRole } from '../../../../../src/infrastructure/middleware/rbac'

export async function GET(req: Request, { params }: { params: { id: string } }) {
  const userReq = await requireAuth(new Request(req.url, { headers: req.headers }))
  if (!userReq) return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 })
  try {
    const p = await service.getProduct(params.id)
    return NextResponse.json({ success: true, message: 'Product retrieved', data: p })
  } catch (err: any) {
    return NextResponse.json({ success: false, message: err.message }, { status: 404 })
  }
}

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  const userReq = await requireAuth(new Request(req.url, { headers: req.headers }))
  if (!userReq) return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 })
  if (!hasRole(userReq, ['ADMIN'])) return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 })
  const body = await req.json()
  const parsed = updateProductSchema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ success: false, message: 'Validation Error', errors: parsed.error.errors }, { status: 400 })
  try {
    const updated = await service.updateProduct(params.id, parsed.data, userReq.id)
    return NextResponse.json({ success: true, message: 'Product updated', data: updated })
  } catch (err: any) {
    return NextResponse.json({ success: false, message: err.message }, { status: 400 })
  }
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  const userReq = await requireAuth(new Request(req.url, { headers: req.headers }))
  if (!userReq) return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 })
  if (!hasRole(userReq, ['ADMIN'])) return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 })
  try {
    await service.deleteProduct(params.id, userReq.id)
    return NextResponse.json({ success: true, message: 'Product deleted' })
  } catch (err: any) {
    return NextResponse.json({ success: false, message: err.message }, { status: 400 })
  }
}

export async function POST(req: Request, { params }: { params: { id: string } }) {
  // record stock movement
  const userReq = await requireAuth(new Request(req.url, { headers: req.headers }))
  if (!userReq) return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 })
  if (!hasRole(userReq, ['ADMIN', 'STAFF'])) return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 })
  const body = await req.json()
  const parsed = stockMovementSchema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ success: false, message: 'Validation Error', errors: parsed.error.errors }, { status: 400 })
  try {
    const res = await service.recordStockMovement(params.id, parsed.data, userReq.id)
    return NextResponse.json({ success: true, message: 'Stock movement recorded', data: res })
  } catch (err: any) {
    return NextResponse.json({ success: false, message: err.message }, { status: 400 })
  }
}

import { NextResponse } from 'next/server'
import * as service from '../../../../../../src/modules/inventory/service'
import { materialTransactionSchema } from '../../../../../../src/modules/inventory/schemas'
import { requireAuth } from '../../../../../../src/infrastructure/middleware/auth'
import { hasRole } from '../../../../../../src/infrastructure/middleware/rbac'

export async function POST(req: Request, { params }: { params: { id: string } }) {
  const userReq = await requireAuth(new Request(req.url, { headers: req.headers }))
  if (!userReq) return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 })
  // ADMIN and STAFF can record transactions
  if (!hasRole(userReq, ['ADMIN', 'STAFF'])) return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 })
  const body = await req.json()
  const parsed = materialTransactionSchema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ success: false, message: 'Validation Error', errors: parsed.error.errors }, { status: 400 })
  try {
    const res = await service.recordTransaction(params.id, parsed.data, userReq.id)
    return NextResponse.json({ success: true, message: 'Transaction recorded', data: res })
  } catch (err: any) {
    return NextResponse.json({ success: false, message: err.message }, { status: 400 })
  }
}

export async function GET(req: Request, { params }: { params: { id: string } }) {
  const userReq = await requireAuth(new Request(req.url, { headers: req.headers }))
  if (!userReq) return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 })
  // ADMIN and MANAGER can view transactions; STAFF can view for assigned
  if (!hasRole(userReq, ['ADMIN', 'MANAGER', 'STAFF'])) return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 })
  const url = new URL(req.url)
  const skip = Number(url.searchParams.get('skip') || 0)
  const take = Number(url.searchParams.get('take') || 100)
  const data = await service.getMaterialTransactions(params.id, { skip, take })
  return NextResponse.json({ success: true, message: 'Transactions retrieved', data })
}

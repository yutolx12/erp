import { NextResponse } from 'next/server'
import * as service from '../../../../../src/modules/employees/service'
import { updateEmployeeSchema } from '../../../../../src/modules/employees/schemas'
import { requireAuth } from '../../../../../src/infrastructure/middleware/auth'
import { hasRole } from '../../../../../src/infrastructure/middleware/rbac'

export async function GET(req: Request, { params }: { params: { id: string } }) {
  const userReq = await requireAuth(new Request(req.url, { headers: req.headers }))
  if (!userReq) return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 })
  const { id } = params
  try {
    const emp = await service.getEmployee(id)
    // STAFF can view own profile if email matches
    if (!hasRole(userReq, ['ADMIN', 'MANAGER']) && userReq.email !== emp.email) return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 })
    return NextResponse.json({ success: true, message: 'Employee retrieved', data: emp })
  } catch (err: any) {
    return NextResponse.json({ success: false, message: err.message }, { status: 404 })
  }
}

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  const userReq = await requireAuth(new Request(req.url, { headers: req.headers }))
  if (!userReq) return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 })
  const { id } = params
  const body = await req.json()
  const parsed = updateEmployeeSchema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ success: false, message: 'Validation Error', errors: parsed.error.errors }, { status: 400 })
  try {
    const emp = await service.getEmployee(id)
    if (!hasRole(userReq, ['ADMIN']) && userReq.email !== emp.email) return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 })
    const updated = await service.updateEmployee(id, parsed.data)
    return NextResponse.json({ success: true, message: 'Employee updated', data: updated })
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
    await service.deactivateEmployee(id)
    return NextResponse.json({ success: true, message: 'Employee deactivated' })
  } catch (err: any) {
    return NextResponse.json({ success: false, message: err.message }, { status: 400 })
  }
}

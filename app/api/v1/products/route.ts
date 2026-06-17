import { NextResponse } from 'next/server'
import * as service from '../../../../src/modules/products/service'
import { createProductSchema } from '../../../../src/modules/products/schemas'
import { requireAuth } from '../../../../src/infrastructure/middleware/auth'
import { hasRole } from '../../../../src/infrastructure/middleware/rbac'

export async function GET(req: Request) {
  const user = await requireAuth(new Request(req.url, { headers: req.headers }))
  if (!user) return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 })
  const url = new URL(req.url)
  const skip = Number(url.searchParams.get('skip') || 0)
  const take = Number(url.searchParams.get('take') || 50)
  const data = await service.listProducts({ skip, take })
  return NextResponse.json({ success: true, message: 'Products retrieved', data })
}

export async function POST(req: Request) {
  const user = await requireAuth(new Request(req.url, { headers: req.headers }))
  if (!user) return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 })
  if (!hasRole(user, ['ADMIN'])) return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 })
  const body = await req.json()
  const parsed = createProductSchema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ success: false, message: 'Validation Error', errors: parsed.error.errors }, { status: 400 })
  try {
    const created = await service.createProduct(parsed.data, user.id)
    return NextResponse.json({ success: true, message: 'Product created', data: created }, { status: 201 })
  } catch (err: any) {
    return NextResponse.json({ success: false, message: err.message }, { status: 400 })
  }
}

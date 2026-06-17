import { NextResponse } from 'next/server'
import { requireAuth } from '../../../../../src/infrastructure/middleware/auth'

export async function GET(req: Request) {
  const user = await requireAuth(req)
  if (!user) return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 })

  const safeUser = {
    id: user.id,
    email: user.email,
    fullName: user.fullName,
    roles: (user.roles || []).map((r: any) => r.role?.name),
  }

  return NextResponse.json({ success: true, message: 'OK', data: safeUser })
}

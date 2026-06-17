import { NextResponse } from 'next/server'
import * as service from '../../../../src/modules/auth/service'
import { requireAuth } from '../../../../src/infrastructure/middleware/auth'

export async function POST(req: Request) {
  const url = new URL(req.url)
  if (url.pathname.endsWith('/login')) {
    const body = await req.json()
    try {
      const result = await service.login(body.email, body.password)
      return NextResponse.json({ success: true, message: 'Login successful', data: result })
    } catch (err: any) {
      return NextResponse.json({ success: false, message: err.message }, { status: 401 })
    }
  }

  if (url.pathname.endsWith('/refresh')) {
    const body = await req.json()
    try {
      const token = await service.refresh(body.refreshToken)
      return NextResponse.json({ success: true, message: 'Token refreshed', data: token })
    } catch (err: any) {
      return NextResponse.json({ success: false, message: err.message }, { status: 401 })
    }
  }

  return NextResponse.json({ success: false, message: 'Not found' }, { status: 404 })
}

export async function GET(req: Request) {
  return NextResponse.json({ success: false, message: 'Not found' }, { status: 404 })
}

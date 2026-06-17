import { NextResponse } from 'next/server'
import * as service from '../../../../../src/modules/auth/service'

export async function POST(req: Request) {
  const body = await req.json()
  try {
    const token = await service.refresh(body.refreshToken)
    return NextResponse.json({ success: true, message: 'Token refreshed', data: token })
  } catch (err: any) {
    return NextResponse.json({ success: false, message: err.message }, { status: 401 })
  }
}

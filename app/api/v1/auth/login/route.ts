import { NextResponse } from 'next/server'
import * as service from '../../../../../src/modules/auth/service'

export async function POST(req: Request) {
  const body = await req.json()
  try {
    const result = await service.login(body.email, body.password)
    return NextResponse.json({ success: true, message: 'Login successful', data: result })
  } catch (err: any) {
    return NextResponse.json({ success: false, message: err.message }, { status: 401 })
  }
}

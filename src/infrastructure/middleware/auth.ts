import { NextRequest, NextResponse } from 'next/server'
import jwt from 'jsonwebtoken'
import prisma from '../database/prismaClient'

const JWT_SECRET = process.env.JWT_SECRET || 'change-me'

export async function requireAuth(req: NextRequest | Request) {
  // support both NextRequest and standard Request
  const headers = (req as NextRequest).headers ?? new Headers((req as Request).headers as any)
  const auth = headers.get('authorization')
  if (!auth?.startsWith('Bearer ')) return null
  const token = auth.split(' ')[1]
  try {
    const payload = jwt.verify(token, JWT_SECRET) as any
    const user = await prisma.user.findUnique({ where: { id: payload.sub }, include: { roles: { include: { role: true } } } })
    return user
  } catch (err) {
    return null
  }
}

export function unauthorized() {
  return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 })
}

import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { add } from 'date-fns'
import prisma from '../../infrastructure/database/prismaClient'
import { createRefreshToken, findUserByEmail } from './repository'

const JWT_SECRET = process.env.JWT_SECRET || 'change-me'
const ACCESS_EXPIRES = process.env.JWT_ACCESS_EXPIRES_IN || '15m'
const REFRESH_DAYS = parseInt(process.env.JWT_REFRESH_EXPIRES_IN_DAYS || '30', 10)

export async function login(email: string, password: string) {
  const user: any = await findUserByEmail(email)
  if (!user) throw new Error('Invalid credentials')
  const ok = await bcrypt.compare(password, user.password)
  if (!ok) throw new Error('Invalid credentials')

  const roles = (user.roles || []).map((r: any) => r.role?.name).filter(Boolean)
  const accessToken = jwt.sign({ sub: user.id, roles }, JWT_SECRET, { expiresIn: ACCESS_EXPIRES })
  const refreshToken = jwt.sign({ sub: user.id }, JWT_SECRET, { expiresIn: `${REFRESH_DAYS}d` })

  await createRefreshToken({ userId: user.id, token: refreshToken, expiresAt: add(new Date(), { days: REFRESH_DAYS }) })

  return { user: { id: user.id, email: user.email, fullName: user.fullName }, accessToken, refreshToken }
}

export async function register(data: any) {
  const hashed = await bcrypt.hash(data.password, 10)
  const user = await prisma.user.create({ data: { email: data.email, password: hashed, fullName: data.fullName } })
  return user
}

export async function refresh(refreshToken: string) {
  try {
    const payload: any = jwt.verify(refreshToken, JWT_SECRET)
    const stored = await prisma.refreshToken.findUnique({ where: { token: refreshToken } })
    if (!stored) throw new Error('Invalid refresh token')
    const accessToken = jwt.sign({ sub: payload.sub }, JWT_SECRET, { expiresIn: ACCESS_EXPIRES })
    return { accessToken }
  } catch (err) {
    throw new Error('Invalid refresh token')
  }
}

export async function logout(refreshToken: string) {
  await prisma.refreshToken.deleteMany({ where: { token: refreshToken } })
}

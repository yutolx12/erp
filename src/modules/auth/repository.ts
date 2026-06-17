import prisma from '../../infrastructure/database/prismaClient'

export const findUserByEmail = (email: string) => prisma.user.findUnique({ where: { email }, include: { roles: { include: { role: true } } } })

export const createUser = (data: any) => prisma.user.create({ data })

export const createRefreshToken = (data: any) => prisma.refreshToken.create({ data })

export const deleteRefreshToken = (token: string) => prisma.refreshToken.deleteMany({ where: { token } })

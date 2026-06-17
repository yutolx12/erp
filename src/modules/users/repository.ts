import prisma from '../../infrastructure/database/prismaClient'

export const findUsers = (params: { skip?: number; take?: number } = {}) => {
  const { skip = 0, take = 50 } = params
  return prisma.user.findMany({ where: { deletedAt: null }, skip, take, include: { roles: { include: { role: true } } } })
}

export const findUserById = (id: string) => prisma.user.findUnique({ where: { id }, include: { roles: { include: { role: true } } } })

export const findUserByEmail = (email: string) => prisma.user.findUnique({ where: { email }, include: { roles: { include: { role: true } } } })

export const createUser = (data: any) => prisma.user.create({ data })

export const updateUser = (id: string, data: any) => prisma.user.update({ where: { id }, data })

export const softDeleteUser = (id: string) => prisma.user.update({ where: { id }, data: { deletedAt: new Date(), isActive: false } })

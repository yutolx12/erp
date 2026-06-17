import prisma from '../../infrastructure/database/prismaClient'

export const findOrders = (params: { skip?: number; take?: number } = {}) => {
  const { skip = 0, take = 50 } = params
  return prisma.productionOrder.findMany({ where: { deletedAt: null }, skip, take, include: { product: true, results: true } })
}

export const findOrderById = (id: string) => prisma.productionOrder.findUnique({ where: { id }, include: { product: true, results: true } })

export const findOrderByNumber = (orderNumber: string) => prisma.productionOrder.findUnique({ where: { orderNumber }, include: { product: true, results: true } })

export const createOrder = (data: any) => prisma.productionOrder.create({ data })

export const updateOrder = (id: string, data: any) => prisma.productionOrder.update({ where: { id }, data })

export const deleteOrder = (id: string) => prisma.productionOrder.update({ where: { id }, data: { deletedAt: new Date() } })

export const createResult = (data: any) => prisma.productionResult.create({ data })

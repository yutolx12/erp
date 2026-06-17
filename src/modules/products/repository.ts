import prisma from '../../infrastructure/database/prismaClient'

export const findProducts = (params: { skip?: number; take?: number } = {}) => {
  const { skip = 0, take = 50 } = params
  return prisma.product.findMany({ where: { deletedAt: null }, skip, take })
}

export const findProductById = (id: string) => prisma.product.findUnique({ where: { id } })

export const findProductByCode = (code: string) => prisma.product.findUnique({ where: { code } })

export const createProduct = (data: any) => prisma.product.create({ data })

export const updateProduct = (id: string, data: any) => prisma.product.update({ where: { id }, data })

export const deleteProduct = (id: string) => prisma.product.update({ where: { id }, data: { deletedAt: new Date(), status: 'INACTIVE' } })

export const createStockMovement = (data: any) => prisma.productStockMovement.create({ data })

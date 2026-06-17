import prisma from '../../infrastructure/database/prismaClient'

export const findMaterials = (params: { skip?: number; take?: number } = {}) => {
  const { skip = 0, take = 50 } = params
  return prisma.rawMaterial.findMany({ where: { deletedAt: null }, skip, take })
}

export const findMaterialById = (id: string) => prisma.rawMaterial.findUnique({ where: { id } })

export const findMaterialByCode = (code: string) => prisma.rawMaterial.findUnique({ where: { code } })

export const createMaterial = (data: any) => prisma.rawMaterial.create({ data })

export const updateMaterial = (id: string, data: any) => prisma.rawMaterial.update({ where: { id }, data })

export const deleteMaterial = (id: string) => prisma.rawMaterial.update({ where: { id }, data: { deletedAt: new Date(), status: 'INACTIVE' } })

export const createTransaction = (data: any) => prisma.materialTransaction.create({ data })

export const findTransactionsByMaterial = (materialId: string, params: { skip?: number; take?: number } = {}) => {
  const { skip = 0, take = 100 } = params
  return prisma.materialTransaction.findMany({ where: { materialId }, skip, take, orderBy: { createdAt: 'desc' } })
}

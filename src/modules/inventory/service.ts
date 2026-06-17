import * as repo from './repository'
import prisma from '../../infrastructure/database/prismaClient'

export async function listMaterials(opts: { skip?: number; take?: number } = {}) {
  return repo.findMaterials(opts)
}

export async function getMaterial(id: string) {
  const m = await repo.findMaterialById(id)
  if (!m) throw new Error('Material not found')
  return m
}

export async function createMaterial(data: any, actorId?: string) {
  const existing = await repo.findMaterialByCode(data.code)
  if (existing) throw new Error('Material code already exists')
  const material = await repo.createMaterial({ ...data, createdBy: actorId })
  return material
}

export async function updateMaterial(id: string, data: any, actorId?: string) {
  return repo.updateMaterial(id, { ...data, updatedBy: actorId })
}

export async function deleteMaterial(id: string, actorId?: string) {
  return repo.deleteMaterial(id)
}

export async function recordTransaction(materialId: string, tx: { type: string; quantity: number; reference?: string; notes?: string }, actorId?: string) {
  const material = await repo.findMaterialById(materialId)
  if (!material) throw new Error('Material not found')

  let newStock = Number(material.currentStock)
  if (tx.type === 'IN') newStock += tx.quantity
  else newStock -= tx.quantity

  if (newStock < 0) throw new Error('Insufficient stock')

  // create transaction and update material in a transaction
  const res = await prisma.$transaction(async (pr) => {
    const created = await pr.materialTransaction.create({ data: { materialId, type: tx.type as any, quantity: tx.quantity, reference: tx.reference, notes: tx.notes, createdBy: actorId } })
    const updated = await pr.rawMaterial.update({ where: { id: materialId }, data: { currentStock: newStock, updatedBy: actorId } })
    return { created, updated }
  })

  return res
}

export async function getMaterialTransactions(materialId: string, opts: { skip?: number; take?: number } = {}) {
  return repo.findTransactionsByMaterial(materialId, opts)
}

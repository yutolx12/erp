import * as repo from './repository'
import prisma from '../../infrastructure/database/prismaClient'

export async function listProducts(opts: { skip?: number; take?: number } = {}) {
  return repo.findProducts(opts)
}

export async function getProduct(id: string) {
  const p = await repo.findProductById(id)
  if (!p) throw new Error('Product not found')
  return p
}

export async function createProduct(data: any, actorId?: string) {
  const existing = await repo.findProductByCode(data.code)
  if (existing) throw new Error('Product code already exists')
  const product = await repo.createProduct({ ...data, createdBy: actorId })
  return product
}

export async function updateProduct(id: string, data: any, actorId?: string) {
  return repo.updateProduct(id, { ...data, updatedBy: actorId })
}

export async function deleteProduct(id: string, actorId?: string) {
  return repo.deleteProduct(id)
}

export async function recordStockMovement(productId: string, mv: { type: string; quantity: number; reference?: string; notes?: string }, actorId?: string) {
  const product = await repo.findProductById(productId)
  if (!product) throw new Error('Product not found')

  let newStock = Number(product.stock)
  if (mv.type === 'IN') newStock += mv.quantity
  else newStock -= mv.quantity
  if (newStock < 0) throw new Error('Insufficient stock')

  const res = await prisma.$transaction(async (pr) => {
    const created = await pr.productStockMovement.create({ data: { productId, type: mv.type, quantity: mv.quantity, reference: mv.reference, notes: mv.notes, createdBy: actorId } })
    const updated = await pr.product.update({ where: { id: productId }, data: { stock: newStock, updatedBy: actorId } })
    return { created, updated }
  })

  return res
}

export async function createShipment(data: any, actorId?: string) {
  const product = await repo.findProductById(data.productId)
  if (!product) throw new Error('Product not found')
  if (product.stock < data.quantity) throw new Error('Insufficient stock')

  const res = await prisma.$transaction(async (pr) => {
    const ship = await pr.shipment.create({ data: { shipmentNumber: data.shipmentNumber, productId: data.productId, quantity: data.quantity, destination: data.destination, date: data.date ? new Date(data.date) : new Date(), createdBy: actorId } })
    const updated = await pr.product.update({ where: { id: data.productId }, data: { stock: Number(product.stock) - Number(data.quantity), updatedBy: actorId } })
    await pr.productStockMovement.create({ data: { productId: data.productId, type: 'OUT', quantity: data.quantity, reference: data.shipmentNumber, notes: `Shipment ${data.shipmentNumber}`, createdBy: actorId } })
    return { ship, updated }
  })

  return res
}

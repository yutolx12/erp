import * as repo from './repository'
import prisma from '../../infrastructure/database/prismaClient'

export async function listOrders(opts: { skip?: number; take?: number } = {}) {
  return repo.findOrders(opts)
}

export async function getOrder(id: string) {
  const o = await repo.findOrderById(id)
  if (!o) throw new Error('Production order not found')
  return o
}

export async function createOrder(data: any, actorId?: string) {
  const existing = await repo.findOrderByNumber(data.orderNumber)
  if (existing) throw new Error('Order number already exists')
  const order = await repo.createOrder({ ...data, createdBy: actorId })
  return order
}

export async function updateOrder(id: string, data: any, actorId?: string) {
  return repo.updateOrder(id, { ...data, updatedBy: actorId })
}

export async function updateStatus(id: string, status: 'QUEUED' | 'IN_PROGRESS' | 'COMPLETED', actorId?: string) {
  return repo.updateOrder(id, { status, updatedBy: actorId })
}

export async function recordResult(orderId: string, result: { actualQuantity: number; defectQuantity?: number; notes?: string }, actorId?: string) {
  const order = await repo.findOrderById(orderId)
  if (!order) throw new Error('Production order not found')

  // Transaction: create result, update order status if completed, and update product stock
  const res = await prisma.$transaction(async (pr) => {
    const created = await pr.productionResult.create({ data: { productionOrderId: orderId, actualQuantity: result.actualQuantity, defectQuantity: result.defectQuantity || 0, notes: result.notes, createdBy: actorId } })

    // update product stock
    const product = await pr.product.findUnique({ where: { id: order.productId } })
    if (!product) throw new Error('Product not found')
    const newStock = Number(product.stock) + Number(result.actualQuantity)
    await pr.product.update({ where: { id: product.id }, data: { stock: newStock, updatedBy: actorId } })

    // optionally update order status
    await pr.productionOrder.update({ where: { id: orderId }, data: { status: 'COMPLETED', updatedBy: actorId } })

    return { created }
  })

  return res
}

export async function deleteOrder(id: string) {
  return repo.deleteOrder(id)
}

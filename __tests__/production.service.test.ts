import * as service from '../src/modules/production/service'

jest.mock('../src/infrastructure/database/prismaClient', () => ({
  productionOrder: {
    findMany: jest.fn().mockResolvedValue([]),
    findUnique: jest.fn().mockResolvedValue({ id: 'order-1', productId: 'prod-1', orderNumber: 'PO-001', quantityTarget: 100 }),
    create: jest.fn().mockImplementation((data) => ({ id: 'order-1', ...data })),
    update: jest.fn().mockImplementation((args) => ({ id: args.where.id, ...args.data }))
  },
  productionResult: {
    create: jest.fn().mockImplementation((data) => ({ id: 'res-1', ...data }))
  },
  product: {
    findUnique: jest.fn().mockResolvedValue({ id: 'prod-1', stock: 10 }),
    update: jest.fn().mockImplementation((args) => ({ id: args.where.id, ...args.data }))
  },
  $transaction: jest.fn().mockImplementation(async (fn: any) => {
    const prisma = require('../src/infrastructure/database/prismaClient')
    return fn(prisma)
  })
}))

describe('Production service', () => {
  it('lists orders', async () => {
    const r = await service.listOrders()
    expect(r).toEqual([])
  })

  it('creates an order', async () => {
    const o = await service.createOrder({ orderNumber: 'PO-001', productId: 'prod-1', quantityTarget: 50 })
    expect(o).toHaveProperty('orderNumber', 'PO-001')
  })

  it('records production result and updates product stock', async () => {
    const res = await service.recordResult('order-1', { actualQuantity: 20 })
    expect(res).toHaveProperty('created')
  })
})

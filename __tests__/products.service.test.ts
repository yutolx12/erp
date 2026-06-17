import * as service from '../src/modules/products/service'

jest.mock('../src/infrastructure/database/prismaClient', () => ({
  product: {
    findMany: jest.fn().mockResolvedValue([]),
    findUnique: jest.fn().mockResolvedValue({ id: 'prod-1', code: 'P001', stock: 20 }),
    create: jest.fn().mockImplementation((data) => ({ id: 'prod-1', ...data })),
    update: jest.fn().mockImplementation((args) => ({ id: args.where.id, ...args.data }))
  },
  productStockMovement: {
    create: jest.fn().mockImplementation((data) => ({ id: 'mv-1', ...data }))
  },
  shipment: {
    create: jest.fn().mockImplementation((data) => ({ id: 'ship-1', ...data }))
  },
  $transaction: jest.fn().mockImplementation(async (fn: any) => {
    const prisma = require('../src/infrastructure/database/prismaClient')
    return fn(prisma)
  })
}))

describe('Products service', () => {
  it('lists products', async () => {
    const r = await service.listProducts()
    expect(r).toEqual([])
  })

  it('creates product', async () => {
    const p = await service.createProduct({ code: 'P001', name: 'Prod', unit: 'pcs' })
    expect(p).toHaveProperty('code', 'P001')
  })

  it('records stock OUT movement and fails if insufficient', async () => {
    await expect(service.recordStockMovement('prod-1', { type: 'OUT', quantity: 100 })).rejects.toThrow()
  })

  it('creates shipment and deducts stock', async () => {
    const res = await service.createShipment({ shipmentNumber: 'S001', productId: 'prod-1', quantity: 5 })
    expect(res).toHaveProperty('ship')
  })
})

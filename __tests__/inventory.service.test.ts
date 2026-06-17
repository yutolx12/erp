import * as service from '../src/modules/inventory/service'

jest.mock('../src/infrastructure/database/prismaClient', () => ({
  rawMaterial: {
    findMany: jest.fn().mockResolvedValue([]),
    findUnique: jest.fn().mockResolvedValue({ id: 'mat-1', code: 'M001', currentStock: 10 }),
    create: jest.fn().mockImplementation((data) => ({ id: 'mat-1', ...data })),
    update: jest.fn().mockImplementation((args) => ({ id: args.where.id, ...args.data }))
  },
  materialTransaction: {
    create: jest.fn().mockImplementation((data) => ({ id: 'tx-1', ...data }))
  },
  $transaction: jest.fn().mockImplementation(async (fn: any) => {
    // simple passthrough: call fn with prisma mock
    const prisma = require('../src/infrastructure/database/prismaClient')
    return fn(prisma)
  })
}))

describe('Inventory service', () => {
  it('lists materials', async () => {
    const r = await service.listMaterials()
    expect(r).toEqual([])
  })

  it('records IN transaction and updates stock', async () => {
    const res = await service.recordTransaction('mat-1', { type: 'IN', quantity: 5 })
    expect(res).toHaveProperty('created')
    expect(res).toHaveProperty('updated')
  })
})

import * as reports from '../src/modules/reports/service'

jest.mock('../src/infrastructure/database/prismaClient', () => ({
  rawMaterial: {
    findMany: jest.fn().mockResolvedValue([{ id: 'm1', code: 'RM001', name: 'Material A', unit: 'kg', currentStock: 100, minimumStock: 10, price: '10.00', status: 'ACTIVE' }])
  },
  productionOrder: {
    findMany: jest.fn().mockResolvedValue([{ id: 'o1', orderNumber: 'PO-1', productId: 'p1', quantityTarget: 100, status: 'QUEUED', product: { name: 'Product A' }, results: [] }])
  }
}))

describe('Reports service', () => {
  it('generates excel inventory report', async () => {
    const r = await reports.generateInventoryReport('excel')
    expect(r).toHaveProperty('buffer')
    expect(r.buffer).toBeInstanceOf(Buffer)
    expect(r.extension).toBe('xlsx')
  })

  it('generates pdf production report', async () => {
    const r = await reports.generateProductionReport('pdf')
    expect(r).toHaveProperty('buffer')
    expect(r.buffer).toBeInstanceOf(Buffer)
    expect(r.extension).toBe('pdf')
  })
})

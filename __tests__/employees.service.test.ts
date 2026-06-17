import * as service from '../src/modules/employees/service'

jest.mock('../src/infrastructure/database/prismaClient', () => ({
  employee: {
    findMany: jest.fn().mockResolvedValue([]),
    findUnique: jest.fn().mockResolvedValue(null),
    create: jest.fn().mockImplementation((data) => ({ id: 'emp-uuid', ...data })),
    update: jest.fn().mockImplementation((args) => ({ id: args.where.id, ...args.data }))
  }
}))

describe('Employees service', () => {
  it('lists employees', async () => {
    const r = await service.listEmployees()
    expect(r).toEqual([])
  })

  it('creates employee', async () => {
    const emp = await service.createEmployee({ employeeId: 'E001', fullName: 'John Doe' })
    expect(emp).toHaveProperty('id')
    expect(emp).toHaveProperty('employeeId', 'E001')
  })
})

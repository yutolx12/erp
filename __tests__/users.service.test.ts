import * as service from '../src/modules/users/service'
import prisma from '../src/infrastructure/database/prismaClient'

jest.mock('../src/infrastructure/database/prismaClient', () => ({
  user: {
    findMany: jest.fn().mockResolvedValue([]),
    findUnique: jest.fn().mockResolvedValue(null),
    create: jest.fn().mockImplementation((data) => ({ id: 'uuid', ...data })),
    update: jest.fn().mockImplementation((args) => ({ id: args.where.id, ...args.data }))
  },
  role: {
    findUnique: jest.fn().mockResolvedValue({ id: 'role-uuid', name: 'STAFF' })
  },
  userRole: {
    create: jest.fn().mockResolvedValue(true)
  }
}))

describe('Users service', () => {
  it('lists users', async () => {
    const users = await service.listUsers()
    expect(users).toEqual([])
  })

  it('creates a user', async () => {
    const u = await service.createUser({ email: 'a@b.com', password: 'password123', fullName: 'Test' })
    expect(u).toHaveProperty('id')
    expect(u).toHaveProperty('email')
  })
})

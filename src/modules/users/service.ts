import bcrypt from 'bcrypt'
import prisma from '../../infrastructure/database/prismaClient'
import * as repo from './repository'

export async function listUsers(opts: { skip?: number; take?: number } = {}) {
  return repo.findUsers(opts)
}

export async function getUser(id: string) {
  const user = await repo.findUserById(id)
  if (!user) throw new Error('User not found')
  return user
}

export async function createUser(data: { email: string; password: string; fullName: string; role?: string }) {
  const existing = await repo.findUserByEmail(data.email)
  if (existing) throw new Error('Email already used')
  const hashed = await bcrypt.hash(data.password, 10)
  const user = await prisma.user.create({ data: { email: data.email, password: hashed, fullName: data.fullName } })
  // assign role if provided
  const roleName = data.role || 'STAFF'
  const role = await prisma.role.findUnique({ where: { name: roleName } })
  if (role) {
    await prisma.userRole.create({ data: { userId: user.id, roleId: role.id } })
  }
  return user
}

export async function updateUser(id: string, data: any) {
  if (data.password) {
    data.password = await bcrypt.hash(data.password, 10)
  }
  return repo.updateUser(id, data)
}

export async function deleteUser(id: string) {
  return repo.softDeleteUser(id)
}

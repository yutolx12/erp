import * as repo from './repository'
import prisma from '../../infrastructure/database/prismaClient'

export async function listEmployees(opts: { skip?: number; take?: number } = {}) {
  return repo.findEmployees(opts)
}

export async function getEmployee(id: string) {
  const e = await repo.findEmployeeById(id)
  if (!e) throw new Error('Employee not found')
  return e
}

export async function createEmployee(data: any) {
  const existing = await repo.findEmployeeByEmployeeId(data.employeeId)
  if (existing) throw new Error('Employee ID already exists')
  const emp = await repo.createEmployee(data)
  return emp
}

export async function updateEmployee(id: string, data: any) {
  return repo.updateEmployee(id, data)
}

export async function deactivateEmployee(id: string) {
  return repo.deactivateEmployee(id)
}

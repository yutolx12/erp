import prisma from '../../infrastructure/database/prismaClient'

export const findEmployees = (params: { skip?: number; take?: number } = {}) => {
  const { skip = 0, take = 50 } = params
  return prisma.employee.findMany({ where: { deletedAt: null }, skip, take })
}

export const findEmployeeById = (id: string) => prisma.employee.findUnique({ where: { id } })

export const findEmployeeByEmployeeId = (employeeId: string) => prisma.employee.findUnique({ where: { employeeId } })

export const createEmployee = (data: any) => prisma.employee.create({ data })

export const updateEmployee = (id: string, data: any) => prisma.employee.update({ where: { id }, data })

export const deactivateEmployee = (id: string) => prisma.employee.update({ where: { id }, data: { status: 'INACTIVE', deletedAt: new Date() } })

import { z } from 'zod'

export const createEmployeeSchema = z.object({
  employeeId: z.string().min(1),
  fullName: z.string().min(2),
  email: z.string().email().optional(),
  phone: z.string().optional(),
  position: z.string().optional(),
  department: z.string().optional(),
  joinDate: z.string().optional(),
  status: z.enum(['ACTIVE', 'INACTIVE']).optional()
})

export const updateEmployeeSchema = z.object({
  fullName: z.string().min(2).optional(),
  email: z.string().email().optional(),
  phone: z.string().optional(),
  position: z.string().optional(),
  department: z.string().optional(),
  joinDate: z.string().optional(),
  status: z.enum(['ACTIVE', 'INACTIVE']).optional()
})

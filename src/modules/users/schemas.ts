import { z } from 'zod'

export const createUserSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  fullName: z.string().min(2),
  role: z.enum(['ADMIN', 'MANAGER', 'STAFF']).optional()
})

export const updateUserSchema = z.object({
  fullName: z.string().min(2).optional(),
  password: z.string().min(8).optional(),
  isActive: z.boolean().optional()
})

import { z } from 'zod'

export const createProductSchema = z.object({
  code: z.string().min(1),
  name: z.string().min(1),
  category: z.string().optional(),
  unit: z.string().min(1),
  stock: z.number().nonnegative().optional().default(0),
  price: z.string().optional(),
  status: z.enum(['ACTIVE', 'INACTIVE']).optional()
})

export const updateProductSchema = z.object({
  name: z.string().optional(),
  category: z.string().optional(),
  unit: z.string().optional(),
  stock: z.number().nonnegative().optional(),
  price: z.string().optional(),
  status: z.enum(['ACTIVE', 'INACTIVE']).optional()
})

export const stockMovementSchema = z.object({
  type: z.string().min(1),
  quantity: z.number().positive(),
  reference: z.string().optional(),
  notes: z.string().optional()
})

export const shipmentSchema = z.object({
  shipmentNumber: z.string().min(1),
  productId: z.string().uuid(),
  quantity: z.number().positive(),
  destination: z.string().optional(),
  date: z.string().optional()
})

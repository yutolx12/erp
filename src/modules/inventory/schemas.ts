import { z } from 'zod'

export const createMaterialSchema = z.object({
  code: z.string().min(1),
  name: z.string().min(1),
  category: z.string().optional(),
  unit: z.string().min(1),
  currentStock: z.number().optional().default(0),
  minimumStock: z.number().optional().default(0),
  price: z.string().optional(),
  status: z.enum(['ACTIVE', 'INACTIVE']).optional()
})

export const updateMaterialSchema = z.object({
  name: z.string().optional(),
  category: z.string().optional(),
  unit: z.string().optional(),
  currentStock: z.number().optional(),
  minimumStock: z.number().optional(),
  price: z.string().optional(),
  status: z.enum(['ACTIVE', 'INACTIVE']).optional()
})

export const materialTransactionSchema = z.object({
  type: z.enum(['IN', 'OUT', 'PRODUCTION_USAGE']),
  quantity: z.number().positive(),
  reference: z.string().optional(),
  notes: z.string().optional()
})

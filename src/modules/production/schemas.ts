import { z } from 'zod'

export const createProductionOrderSchema = z.object({
  orderNumber: z.string().min(1),
  productId: z.string().uuid(),
  quantityTarget: z.number().positive(),
  startDate: z.string().optional(),
  dueDate: z.string().optional(),
  assignedStaff: z.string().optional()
})

export const updateProductionOrderSchema = z.object({
  quantityTarget: z.number().positive().optional(),
  startDate: z.string().optional(),
  dueDate: z.string().optional(),
  assignedStaff: z.string().optional(),
  status: z.enum(['QUEUED', 'IN_PROGRESS', 'COMPLETED']).optional()
})

export const productionResultSchema = z.object({
  actualQuantity: z.number().nonnegative(),
  defectQuantity: z.number().nonnegative().optional().default(0),
  notes: z.string().optional()
})

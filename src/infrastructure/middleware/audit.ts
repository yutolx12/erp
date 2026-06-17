import prisma from '../database/prismaClient'

export async function recordAudit(action: string, entity: string, entityId: string | null, userId: string | null, payload: any = null) {
  try {
    await prisma.auditLog.create({ data: { action, entity, entityId, userId, payload } })
  } catch (err) {
    // best-effort: do not block main flow
    console.error('Audit error', err)
  }
}

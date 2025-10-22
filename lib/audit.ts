import { prisma } from './db'

export type AuditAction = 'CREATE' | 'UPDATE' | 'DELETE' | 'POST'

export interface AuditLogData {
  entity: string
  entityId: string
  action: AuditAction
  actorId?: string
  payload?: any
}

export async function createAuditLog(data: AuditLogData) {
  try {
    await prisma.auditLog.create({
      data: {
        entity: data.entity,
        entityId: data.entityId,
        action: data.action,
        actorId: data.actorId,
        payload: data.payload,
      },
    })
  } catch (error) {
    console.error('Failed to create audit log:', error)
    // Don't throw error to avoid breaking the main operation
  }
}

export async function logPurchasePost(purchaseId: string, actorId?: string) {
  await createAuditLog({
    entity: 'purchases',
    entityId: purchaseId,
    action: 'POST',
    actorId,
    payload: { timestamp: new Date().toISOString() },
  })
}

export async function logSalePost(saleId: string, actorId?: string) {
  await createAuditLog({
    entity: 'sales',
    entityId: saleId,
    action: 'POST',
    actorId,
    payload: { timestamp: new Date().toISOString() },
  })
}

export async function logProductionPost(productionOrderId: string, actorId?: string) {
  await createAuditLog({
    entity: 'production_orders',
    entityId: productionOrderId,
    action: 'POST',
    actorId,
    payload: { timestamp: new Date().toISOString() },
  })
}
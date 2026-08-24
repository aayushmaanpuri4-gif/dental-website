import { prisma } from "@/lib/db";
import { logger } from "@/lib/logger";

export async function recordAuditLog(entry: {
  userId?: string | null;
  action: string;
  entityType: string;
  entityId?: string | null;
  metadata?: Record<string, unknown>;
}) {
  try {
    await prisma.auditLog.create({
      data: {
        userId: entry.userId ?? null,
        action: entry.action,
        entityType: entry.entityType,
        entityId: entry.entityId ?? null,
        metadata: entry.metadata ? JSON.stringify(entry.metadata) : null,
      },
    });
  } catch (error) {
    // Audit logging must never break the primary operation.
    logger.error("Failed to write audit log", {
      action: entry.action,
      entityType: entry.entityType,
      message: error instanceof Error ? error.message : String(error),
    });
  }
}

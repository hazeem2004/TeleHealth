import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../../prisma.service'; // We will create this
import { AuditAction } from '@prisma/client';

export interface AuditLogEntry {
  userId?: string;
  action: AuditAction;
  resource: string;
  ipAddress: string;
  userAgent?: string;
  outcome: 'SUCCESS' | 'FAILURE' | 'DENIED';
  metadata?: Record<string, any>;
}

@Injectable()
export class AuditService {
  private readonly logger = new Logger(AuditService.name);

  constructor(private prisma: PrismaService) {}

  async log(entry: AuditLogEntry) {
    // 1. Sanitize Metadata (Double check to prevent PHI leak)
    const sanitizedMetadata = this.sanitize(entry.metadata);

    try {
      // 2. Write to DB
      await this.prisma.auditLog.create({
        data: {
          userId: entry.userId,
          action: entry.action,
          resource: entry.resource,
          ipAddress: entry.ipAddress,
          userAgent: entry.userAgent,
          outcome: entry.outcome,
          metadata: sanitizedMetadata || {},
        },
      });

      this.logger.log(`Audit: [${entry.action}] by ${entry.userId || 'Anon'} -> ${entry.outcome}`);
    } catch (e) {
      // CRITICAL: If audit fails, should we block the action?
      // In high security: YES. For now, we log to stdout as fallback.
      this.logger.error('FAILED TO WRITE AUDIT LOG', e);
      console.error('CRITICAL AUDIT FAILURE', entry);
    }
  }

  private sanitize(metadata?: Record<string, any>): Record<string, any> {
    if (!metadata) return {};
    // Remove known sensitive keys if they accidentally slip in
    const sensitiveKeys = ['password', 'token', 'ssn', 'diagnosis'];
    const clean = { ...metadata };
    sensitiveKeys.forEach(k => delete clean[k]);
    return clean;
  }
}

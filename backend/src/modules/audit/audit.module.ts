import { Module, Global } from '@nestjs/common';
import { AuditService } from './audit.service';
import { PrismaService } from '../../prisma.service';

@Global() // Audit should be available everywhere
@Module({
  providers: [AuditService, PrismaService],
  exports: [AuditService],
})
export class AuditModule {}

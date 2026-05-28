import { Schema, model } from 'mongoose';

export type AuditLogDocument = {
  action: string;
  actorId?: string;
  entity: string;
  entityId?: string;
  metadata?: Record<string, unknown>;
  createdAt: Date;
};

const auditLogSchema = new Schema<AuditLogDocument>(
  {
    action: { type: String, required: true, index: true },
    actorId: { type: String, index: true },
    entity: { type: String, required: true, index: true },
    entityId: { type: String, index: true },
    metadata: { type: Schema.Types.Mixed }
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
    versionKey: false
  }
);

export const AuditLogModel = model<AuditLogDocument>('AuditLog', auditLogSchema);

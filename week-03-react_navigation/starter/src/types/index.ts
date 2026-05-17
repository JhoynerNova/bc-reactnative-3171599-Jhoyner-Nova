// src/types/index.ts
// Tipos del dominio: Administración de Edificios

/** Tipo de recurso dentro del dominio */
export type ResourceType = 'unit' | 'owner' | 'fee' | 'maintenance';

/** Estado de ocupación de una unidad */
export type UnitStatus = 'ocupado' | 'disponible' | 'en mantenimiento';

/** Estado de pago de una cuota */
export type PaymentStatus = 'pendiente' | 'pagado' | 'vencido';

/** Prioridad de mantenimiento */
export type MaintenancePriority = 'baja' | 'media' | 'alta' | 'urgente';

/** Estado de una solicitud de mantenimiento */
export type MaintenanceStatus = 'abierta' | 'en progreso' | 'completada';

export interface Item {
  id: string;
  name: string;
  description: string;
  /** Tipo de recurso */
  type: ResourceType;

  // --- Unidad ---
  unitNumber?: string;
  floor?: number;
  areaSqm?: number;
  unitStatus?: UnitStatus;

  // --- Propietario ---
  email?: string;
  phone?: string;
  ownedUnits?: string[];

  // --- Cuota ---
  amount?: number;
  feeCategory?: string;
  billingMonth?: string;
  paymentStatus?: PaymentStatus;

  // --- Mantenimiento ---
  location?: string;
  priority?: MaintenancePriority;
  maintenanceStatus?: MaintenanceStatus;
  reportedDate?: string;
}

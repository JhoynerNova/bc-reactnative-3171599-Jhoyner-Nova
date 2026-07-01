// src/types/index.ts
// Domain Types: Building Administration

export type ResourceType = 'unit' | 'owner' | 'fee' | 'maintenance';

export type UnitStatus = 'ocupado' | 'disponible' | 'en mantenimiento';

export type PaymentStatus = 'pendiente' | 'pagado' | 'vencido';

export type MaintenancePriority = 'baja' | 'media' | 'alta' | 'urgente';

export type MaintenanceStatus = 'abierta' | 'en progreso' | 'completada';

export interface Item {
  id: number;
  name: string;
  description?: string;
  type: ResourceType;

  // --- Unit ---
  unitNumber?: string;
  floor?: number;
  areaSqm?: number;
  unitStatus?: UnitStatus;

  // --- Owner ---
  email?: string;
  phone?: string;
  ownedUnits?: string[];

  // --- Fee ---
  amount?: number;
  feeCategory?: string;
  billingMonth?: string;
  paymentStatus?: PaymentStatus;

  // --- Maintenance ---
  location?: string;
  priority?: MaintenancePriority;
  maintenanceStatus?: MaintenanceStatus;
  reportedDate?: string;
}

export type CreateItemPayload = Omit<Item, 'id'>;

export type UpdateItemPayload = Item;

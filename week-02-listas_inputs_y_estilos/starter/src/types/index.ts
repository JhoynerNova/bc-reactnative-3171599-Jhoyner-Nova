// ============================================
// TYPES — Semana 02
// Interfaces del dominio: Administración de Edificios
// ============================================

/** Estado de ocupación de una unidad */
export type UnitStatus = 'ocupado' | 'disponible' | 'en mantenimiento';

/** Tipo de cuota/cargo */
export type FeeCategory = 'administración' | 'servicios' | 'extraordinaria' | 'parqueadero';

/** Estado de pago */
export type PaymentStatus = 'pendiente' | 'pagado' | 'vencido';

/** Prioridad de mantenimiento */
export type MaintenancePriority = 'baja' | 'media' | 'alta' | 'urgente';

/** Estado de una solicitud de mantenimiento */
export type MaintenanceStatus = 'abierta' | 'en progreso' | 'completada';

/**
 * Interfaz principal: representa un elemento del dominio
 * de Administración de Edificios.
 *
 * Cada item puede ser una unidad, propietario, cuota o
 * solicitud de mantenimiento. Se usa un campo `type`
 * para diferenciarlos y campos opcionales para los datos
 * específicos de cada tipo.
 */
export interface Item {
  id: string;
  /** Nombre o título principal del elemento */
  name: string;
  /** Tipo de recurso dentro del dominio */
  type: 'unit' | 'owner' | 'fee' | 'maintenance';
  /** Descripción breve del elemento */
  description: string;

  // --- Campos de Unidad (Unit) ---
  /** Número o identificador del apartamento / oficina */
  unitNumber?: string;
  /** Piso donde se ubica la unidad */
  floor?: number;
  /** Área en metros cuadrados */
  areaSqm?: number;
  /** Estado de ocupación */
  unitStatus?: UnitStatus;

  // --- Campos de Propietario (Owner) ---
  /** Correo electrónico del propietario */
  email?: string;
  /** Teléfono de contacto */
  phone?: string;
  /** Unidad(es) que posee */
  ownedUnits?: string[];

  // --- Campos de Cuota (Fee) ---
  /** Monto en pesos colombianos */
  amount?: number;
  /** Categoría de la cuota */
  feeCategory?: FeeCategory;
  /** Mes de facturación (ej: "2026-05") */
  billingMonth?: string;
  /** Estado del pago */
  paymentStatus?: PaymentStatus;

  // --- Campos de Mantenimiento (Maintenance) ---
  /** Ubicación donde se requiere el mantenimiento */
  location?: string;
  /** Prioridad de la solicitud */
  priority?: MaintenancePriority;
  /** Estado de la solicitud */
  maintenanceStatus?: MaintenanceStatus;
  /** Fecha de reporte (ISO string) */
  reportedDate?: string;
}

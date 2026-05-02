// ============================================================
// TYPES — src/types/index.ts
// ============================================================
// Dominio: Administración de Edificios
// Aprendiz: Jhoyner Arley Nova Oviedo — 3171599
//
// Se definen las interfaces del dominio y un tipo unificado
// DomainCard para renderizar las tarjetas en la UI.
// ============================================================

// ---- UNIT (Unidad / Apartamento) ----
export interface Unit {
  id: string;
  unitNumber: string;       // Número del apartamento, ej: "101", "PH-01"
  floor: number;            // Piso donde se ubica
  area: number;             // Área en m²
  type: 'apartamento' | 'local' | 'parqueadero';
  isOccupied: boolean;      // Si está ocupado actualmente
  imageUri: string;
}

// ---- OWNER (Propietario) ----
export interface Owner {
  id: string;
  firstName: string;        // Nombre del propietario
  lastName: string;         // Apellido del propietario
  document: string;         // Cédula de ciudadanía
  email: string;            // Correo electrónico
  phone: string;            // Teléfono de contacto
  imageUri: string;
}

// ---- FEE (Cuota de Administración) ----
export interface Fee {
  id: string;
  unitNumber: string;       // Número de la unidad que debe pagar
  month: string;            // Mes de la cuota, ej: "2026-05"
  amount: number;           // Monto en pesos colombianos
  isPaid: boolean;          // Si ya fue pagada
  imageUri: string;
}

// ---- MAINTENANCE (Solicitud de Mantenimiento) ----
export interface Maintenance {
  id: string;
  unitNumber: string;       // Unidad que solicita
  description: string;      // Descripción del problema
  priority: 'baja' | 'media' | 'alta' | 'urgente';
  status: 'pendiente' | 'en_progreso' | 'completado';
  imageUri: string;
}

// ---- DOMAIN CARD (Tipo unificado para la UI) ----
// Este tipo permite renderizar cualquier recurso del dominio
// como una tarjeta visual en la pantalla principal.
export interface DomainCard {
  id: string;
  name: string;             // Título principal de la tarjeta
  subtitle: string;         // Subtítulo descriptivo
  detail: string;           // Información adicional
  badge: string;            // Etiqueta de categoría
  badgeColor: string;       // Color del badge
  imageUri: string;         // URL de la imagen
  category: 'unit' | 'owner' | 'fee' | 'maintenance';
}

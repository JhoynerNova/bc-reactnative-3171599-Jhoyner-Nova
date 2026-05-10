import { Item } from '../types';

// ============================================
// MOCK DATA — Semana 02
// Dominio: Administración de Edificios
// 4 recursos: Units, Owners, Fees, Maintenance
// Total: 12 items
// ============================================

export const ITEMS: Item[] = [
  // ─── UNIDADES (Units) ───
  {
    id: '1',
    name: 'Apto 101 - Torre A',
    type: 'unit',
    description: 'Apartamento de 3 habitaciones en el primer piso',
    unitNumber: '101',
    floor: 1,
    areaSqm: 85,
    unitStatus: 'ocupado',
  },
  {
    id: '2',
    name: 'Apto 305 - Torre B',
    type: 'unit',
    description: 'Apartamento tipo estudio con balcón',
    unitNumber: '305',
    floor: 3,
    areaSqm: 48,
    unitStatus: 'disponible',
  },
  {
    id: '3',
    name: 'Oficina 502 - Torre C',
    type: 'unit',
    description: 'Oficina comercial con vista panorámica',
    unitNumber: '502',
    floor: 5,
    areaSqm: 120,
    unitStatus: 'en mantenimiento',
  },

  // ─── PROPIETARIOS (Owners) ───
  {
    id: '4',
    name: 'Carlos Rodríguez',
    type: 'owner',
    description: 'Propietario residente desde 2020',
    email: 'carlos.rodriguez@email.com',
    phone: '+57 310 456 7890',
    ownedUnits: ['101'],
  },
  {
    id: '5',
    name: 'María López',
    type: 'owner',
    description: 'Propietaria de unidad de inversión',
    email: 'maria.lopez@email.com',
    phone: '+57 315 234 5678',
    ownedUnits: ['305'],
  },
  {
    id: '6',
    name: 'Andrés Gómez',
    type: 'owner',
    description: 'Propietario de oficina comercial',
    email: 'andres.gomez@empresa.co',
    phone: '+57 320 987 6543',
    ownedUnits: ['502'],
  },

  // ─── CUOTAS (Fees) ───
  {
    id: '7',
    name: 'Admon. Mayo 2026 - Apto 101',
    type: 'fee',
    description: 'Cuota de administración mensual',
    amount: 350000,
    feeCategory: 'administración',
    billingMonth: '2026-05',
    paymentStatus: 'pagado',
  },
  {
    id: '8',
    name: 'Servicios Abril 2026 - Apto 305',
    type: 'fee',
    description: 'Cobro de servicios públicos comunes',
    amount: 120000,
    feeCategory: 'servicios',
    billingMonth: '2026-04',
    paymentStatus: 'vencido',
  },
  {
    id: '9',
    name: 'Cuota Extra - Pintura Fachada',
    type: 'fee',
    description: 'Cuota extraordinaria para pintura del edificio',
    amount: 500000,
    feeCategory: 'extraordinaria',
    billingMonth: '2026-05',
    paymentStatus: 'pendiente',
  },

  // ─── MANTENIMIENTO (Maintenance) ───
  {
    id: '10',
    name: 'Reparación Ascensor Torre A',
    type: 'maintenance',
    description: 'El ascensor presenta ruidos y se detiene entre pisos',
    location: 'Torre A - Ascensor principal',
    priority: 'urgente',
    maintenanceStatus: 'en progreso',
    reportedDate: '2026-05-02',
  },
  {
    id: '11',
    name: 'Filtración Techo Parqueadero',
    type: 'maintenance',
    description: 'Se detectó filtración de agua en el techo del parqueadero',
    location: 'Sótano 1 - Zona B',
    priority: 'alta',
    maintenanceStatus: 'abierta',
    reportedDate: '2026-05-07',
  },
  {
    id: '12',
    name: 'Cambio Luminarias Pasillos',
    type: 'maintenance',
    description: 'Reemplazo de luminarias fundidas en pasillos del piso 2',
    location: 'Piso 2 - Pasillo central',
    priority: 'baja',
    maintenanceStatus: 'completada',
    reportedDate: '2026-04-15',
  },
];

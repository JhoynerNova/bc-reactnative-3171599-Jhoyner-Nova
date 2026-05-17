// src/data/mockData.ts
// Datos de prueba — Administración de Edificios

import type { Item } from '../types';

export const ITEMS: Item[] = [
  // ─── UNIDADES ───
  {
    id: '1',
    name: 'Apto 101 - Torre A',
    description: 'Apartamento de 3 habitaciones en el primer piso',
    type: 'unit',
    unitNumber: '101',
    floor: 1,
    areaSqm: 85,
    unitStatus: 'ocupado',
  },
  {
    id: '2',
    name: 'Apto 305 - Torre B',
    description: 'Apartamento tipo estudio con balcón',
    type: 'unit',
    unitNumber: '305',
    floor: 3,
    areaSqm: 48,
    unitStatus: 'disponible',
  },
  {
    id: '3',
    name: 'Oficina 502 - Torre C',
    description: 'Oficina comercial con vista panorámica',
    type: 'unit',
    unitNumber: '502',
    floor: 5,
    areaSqm: 120,
    unitStatus: 'en mantenimiento',
  },

  // ─── PROPIETARIOS ───
  {
    id: '4',
    name: 'Carlos Rodríguez',
    description: 'Propietario residente desde 2020',
    type: 'owner',
    email: 'carlos.rodriguez@email.com',
    phone: '+57 310 456 7890',
    ownedUnits: ['101'],
  },
  {
    id: '5',
    name: 'María López',
    description: 'Propietaria de unidad de inversión',
    type: 'owner',
    email: 'maria.lopez@email.com',
    phone: '+57 315 234 5678',
    ownedUnits: ['305'],
  },
  {
    id: '6',
    name: 'Andrés Gómez',
    description: 'Propietario de oficina comercial',
    type: 'owner',
    email: 'andres.gomez@empresa.co',
    phone: '+57 320 987 6543',
    ownedUnits: ['502'],
  },

  // ─── CUOTAS ───
  {
    id: '7',
    name: 'Admon. Mayo 2026 - Apto 101',
    description: 'Cuota de administración mensual',
    type: 'fee',
    amount: 350000,
    feeCategory: 'administración',
    billingMonth: '2026-05',
    paymentStatus: 'pagado',
  },
  {
    id: '8',
    name: 'Servicios Abril 2026 - Apto 305',
    description: 'Cobro de servicios públicos comunes',
    type: 'fee',
    amount: 120000,
    feeCategory: 'servicios',
    billingMonth: '2026-04',
    paymentStatus: 'vencido',
  },
  {
    id: '9',
    name: 'Cuota Extra - Pintura Fachada',
    description: 'Cuota extraordinaria para pintura del edificio',
    type: 'fee',
    amount: 500000,
    feeCategory: 'extraordinaria',
    billingMonth: '2026-05',
    paymentStatus: 'pendiente',
  },

  // ─── MANTENIMIENTO ───
  {
    id: '10',
    name: 'Reparación Ascensor Torre A',
    description: 'El ascensor presenta ruidos y se detiene entre pisos',
    type: 'maintenance',
    location: 'Torre A - Ascensor principal',
    priority: 'urgente',
    maintenanceStatus: 'en progreso',
    reportedDate: '2026-05-02',
  },
  {
    id: '11',
    name: 'Filtración Techo Parqueadero',
    description: 'Se detectó filtración de agua en el techo del parqueadero',
    type: 'maintenance',
    location: 'Sótano 1 - Zona B',
    priority: 'alta',
    maintenanceStatus: 'abierta',
    reportedDate: '2026-05-07',
  },
  {
    id: '12',
    name: 'Cambio Luminarias Pasillos',
    description: 'Reemplazo de luminarias fundidas en pasillos del piso 2',
    type: 'maintenance',
    location: 'Piso 2 - Pasillo central',
    priority: 'baja',
    maintenanceStatus: 'completada',
    reportedDate: '2026-04-15',
  },
];

// Favoritos: selección de items prioritarios para el administrador
export const FAVORITES: Item[] = [
  ITEMS[0],  // Apto 101 - unidad principal
  ITEMS[3],  // Carlos Rodríguez - propietario activo
  ITEMS[9],  // Reparación ascensor - urgente
  ITEMS[7],  // Cuota vencida - requiere atención
];

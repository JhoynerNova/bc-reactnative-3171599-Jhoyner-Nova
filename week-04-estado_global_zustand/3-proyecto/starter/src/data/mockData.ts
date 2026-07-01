// src/data/mockData.ts
// Mock Data - Building Administration

import type { Item } from '../types';

export const ITEMS: Item[] = [
  // --- UNITS ---
  {
    id: '1',
    name: 'Apto 101 - Torre A',
    description: 'Apartment with 3 rooms on the first floor',
    type: 'unit',
    unitNumber: '101',
    floor: 1,
    areaSqm: 85,
    unitStatus: 'ocupado',
  },
  {
    id: '2',
    name: 'Apto 305 - Torre B',
    description: 'Studio apartment with balcony',
    type: 'unit',
    unitNumber: '305',
    floor: 3,
    areaSqm: 48,
    unitStatus: 'disponible',
  },
  {
    id: '3',
    name: 'Oficina 502 - Torre C',
    description: 'Commercial office with panoramic view',
    type: 'unit',
    unitNumber: '502',
    floor: 5,
    areaSqm: 120,
    unitStatus: 'en mantenimiento',
  },

  // --- OWNERS ---
  {
    id: '4',
    name: 'Carlos Rodríguez',
    description: 'Resident owner since 2020',
    type: 'owner',
    email: 'carlos.rodriguez@email.com',
    phone: '+57 310 456 7890',
    ownedUnits: ['101'],
  },
  {
    id: '5',
    name: 'María López',
    description: 'Investment unit owner',
    type: 'owner',
    email: 'maria.lopez@email.com',
    phone: '+57 315 234 5678',
    ownedUnits: ['305'],
  },
  {
    id: '6',
    name: 'Andrés Gómez',
    description: 'Commercial office owner',
    type: 'owner',
    email: 'andres.gomez@empresa.co',
    phone: '+57 320 987 6543',
    ownedUnits: ['502'],
  },

  // --- FEES ---
  {
    id: '7',
    name: 'Admon. Mayo 2026 - Apto 101',
    description: 'Monthly administration fee',
    type: 'fee',
    amount: 350000,
    feeCategory: 'administración',
    billingMonth: '2026-05',
    paymentStatus: 'pagado',
  },
  {
    id: '8',
    name: 'Servicios Abril 2026 - Apto 305',
    description: 'Common utility services fee',
    type: 'fee',
    amount: 120000,
    feeCategory: 'servicios',
    billingMonth: '2026-04',
    paymentStatus: 'vencido',
  },
  {
    id: '9',
    name: 'Cuota Extra - Pintura Fachada',
    description: 'Extraordinary fee for building painting',
    type: 'fee',
    amount: 500000,
    feeCategory: 'extraordinaria',
    billingMonth: '2026-05',
    paymentStatus: 'pendiente',
  },

  // --- MAINTENANCE ---
  {
    id: '10',
    name: 'Reparación Ascensor Torre A',
    description: 'Elevator makes noises and stops between floors',
    type: 'maintenance',
    location: 'Torre A - Main elevator',
    priority: 'urgente',
    maintenanceStatus: 'en progreso',
    reportedDate: '2026-05-02',
  },
  {
    id: '11',
    name: 'Filtración Techo Parqueadero',
    description: 'Water leak detected in the parking ceiling',
    type: 'maintenance',
    location: 'Basement 1 - Zone B',
    priority: 'alta',
    maintenanceStatus: 'abierta',
    reportedDate: '2026-05-07',
  },
  {
    id: '12',
    name: 'Cambio Luminarias Pasillos',
    description: 'Replacement of blown lights in floor 2 corridors',
    type: 'maintenance',
    location: 'Floor 2 - Center corridor',
    priority: 'baja',
    maintenanceStatus: 'completada',
    reportedDate: '2026-04-15',
  },
];

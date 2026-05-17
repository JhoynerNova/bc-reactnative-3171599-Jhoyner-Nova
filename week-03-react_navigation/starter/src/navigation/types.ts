// src/navigation/types.ts
// Tipos de parámetros para cada navigator.
// Dominio: Administración de Edificios

import type { ResourceType, UnitStatus, PaymentStatus, MaintenancePriority, MaintenanceStatus } from '../types';

// ============================================
// TAB NAVIGATOR — pantallas de nivel raíz
// ============================================

export type RootTabParamList = {
  Home: undefined;
  Favorites: undefined;
};

// ============================================
// STACK NAVIGATOR — anidado dentro de la pestaña Home
// ============================================

export type HomeStackParamList = {
  HomeList: undefined;
  HomeDetail: {
    id: string;
    name: string;
    description: string;
    type: ResourceType;
    // Campos de Unidad
    unitNumber?: string;
    floor?: number;
    areaSqm?: number;
    unitStatus?: UnitStatus;
    // Campos de Propietario
    email?: string;
    phone?: string;
    ownedUnits?: string[];
    // Campos de Cuota
    amount?: number;
    feeCategory?: string;
    billingMonth?: string;
    paymentStatus?: PaymentStatus;
    // Campos de Mantenimiento
    location?: string;
    priority?: MaintenancePriority;
    maintenanceStatus?: MaintenanceStatus;
    reportedDate?: string;
  };
};

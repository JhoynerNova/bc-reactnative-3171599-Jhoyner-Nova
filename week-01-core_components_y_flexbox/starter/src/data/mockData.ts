

import { DomainCard } from '../types';

const BADGE_COLORS = {
  unit: '#1f6feb',          // Azul — Unidades
  owner: '#238636',         // Verde — Propietarios
  fee: '#d29922',           // Amarillo — Cuotas
  maintenance: '#da3633',   // Rojo — Mantenimiento
};

export const MOCK_ITEMS: DomainCard[] = [
  // ---- UNIDADES ----
  {
    id: 'unit-1',
    name: 'Apartamento 101',
    subtitle: 'Piso 1 · 72 m² · Ocupado',
    detail: 'Tipo: Apartamento',
    badge: 'Unidad',
    badgeColor: BADGE_COLORS.unit,
    imageUri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQM2lBXqEyp0bkDcz6D7O3HDcKk9b20fPUJPg&s',
    category: 'unit',
  },
  {
    id: 'unit-2',
    name: 'Local 201-A',
    subtitle: 'Piso 2 · 45 m² · Disponible',
    detail: 'Tipo: Local comercial',
    badge: 'Unidad',
    badgeColor: BADGE_COLORS.unit,
    imageUri: 'https://img.freepik.com/fotos-premium/apartamento-dos-niveles-diseno-moderno-moderno-grandes-ventanales-altos-elegante-sala-estar-cocina-colores-brillantes-desnudan-mampara-vidrio-dormitorio-segundo-piso_267786-977.jpg',
    category: 'unit',
  },

  // ---- PROPIETARIOS ----
  {
    id: 'owner-1',
    name: 'Carlos Pérez',
    subtitle: 'CC 1.234.567.890',
    detail: '📧 carlos.perez@email.com · 📱 300-123-4567',
    badge: '👤 Propietario',
    badgeColor: BADGE_COLORS.owner,
    imageUri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSI90t5YglZXKPI1RulZnI4TvAoDKRNm3xcoQ&s',
    category: 'owner',
  },
  {
    id: 'owner-2',
    name: 'María López García',
    subtitle: 'CC 9.876.543.210',
    detail: '📧 maria.lopez@email.com · 📱 310-987-6543',
    badge: '👤 Propietario',
    badgeColor: BADGE_COLORS.owner,
    imageUri: 'https://png.pngtree.com/png-clipart/20250607/original/pngtree-charming-cartoon-illustration-of-a-senior-lady-png-image_19744865.png',
    category: 'owner',
  },

  // ---- CUOTAS DE ADMINISTRACIÓN ----
  {
    id: 'fee-1',
    name: 'Cuota Mayo 2026',
    subtitle: 'Apto 101 · $350.000 COP',
    detail: '✅ Pagada el 02/05/2026',
    badge: '💰 Cuota',
    badgeColor: BADGE_COLORS.fee,
    imageUri: 'https://imagenes.elpais.com/resizer/v2/MBAX3IRTQU5D3JD6N5YGCY6K6U.jpg?auth=d2b458b22f84e9c8a89112db69811945987f71682ef33baaadb3593d3a55fd8d&width=1960&height=1103&smart=true',
    category: 'fee',
  },
  {
    id: 'fee-2',
    name: 'Cuota Mayo 2026',
    subtitle: 'Local 201-A · $280.000 COP',
    detail: '⏳ Pendiente de pago',
    badge: '💰 Cuota',
    badgeColor: BADGE_COLORS.fee,
    imageUri: 'https://imagenes.elpais.com/resizer/v2/MBAX3IRTQU5D3JD6N5YGCY6K6U.jpg?auth=d2b458b22f84e9c8a89112db69811945987f71682ef33baaadb3593d3a55fd8d&width=1960&height=1103&smart=true',
    category: 'fee',
  },

  // ---- SOLICITUDES DE MANTENIMIENTO ----
  {
    id: 'maint-1',
    name: 'Fuga de agua — Apto 101',
    subtitle: 'Prioridad: 🔴 Alta',
    detail: 'Estado: En progreso — Baño principal',
    badge: '🔧 Mantenimiento',
    badgeColor: BADGE_COLORS.maintenance,
    imageUri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSi-Kp_9b_bof6YTgW5ZALTZ1wz2Kz3AihWUw&s',
    category: 'maintenance',
  },
  {
    id: 'maint-2',
    name: 'Cambio luminaria — Pasillo P3',
    subtitle: 'Prioridad: 🟡 Media',
    detail: 'Estado: Pendiente — Zona común piso 3',
    badge: '🔧 Mantenimiento',
    badgeColor: BADGE_COLORS.maintenance,
    imageUri: 'https://skapetze.com/cdn/shop/articles/2acffcf05a083cc9fe833fdeeb88f04a_1200x.jpg?v=1762427847',
    category: 'maintenance',
  },
];

// src/schemas/itemSchema.ts
// Zod schema for validated building items.

import { z } from 'zod';

export const itemSchema = z.object({
  name: z
    .string()
    .min(1, 'Name is required')
    .max(80, 'Maximum 80 characters'),

  description: z
    .string()
    .max(500, 'Maximum 500 characters')
    .optional()
    .or(z.literal('')),

  type: z.enum(['unit', 'owner', 'fee', 'maintenance'], {
    errorMap: () => ({ message: 'Invalid type selected' }),
  }),

  // --- Unit fields ---
  unitNumber: z.string().optional().or(z.literal('')),
  floor: z.coerce.number().int().min(1, 'Floor must be at least 1').optional(),
  areaSqm: z.coerce.number().positive('Area must be a positive number').optional(),
  unitStatus: z.enum(['ocupado', 'disponible', 'en mantenimiento']).optional(),

  // --- Owner fields ---
  email: z.string().email('Invalid email address').optional().or(z.literal('')),
  phone: z.string().optional().or(z.literal('')),
  ownedUnits: z.array(z.string()).optional(),

  // --- Fee fields ---
  amount: z.coerce.number().positive('Amount must be positive').optional(),
  feeCategory: z.string().optional().or(z.literal('')),
  billingMonth: z.string().optional().or(z.literal('')),
  paymentStatus: z.enum(['pendiente', 'pagado', 'vencido']).optional(),

  // --- Maintenance fields ---
  location: z.string().optional().or(z.literal('')),
  priority: z.enum(['baja', 'media', 'alta', 'urgente']).optional(),
  maintenanceStatus: z.enum(['abierta', 'en progreso', 'completada']).optional(),
}).superRefine((data, ctx) => {
  // Conditional refinements based on resource type
  if (data.type === 'unit') {
    if (!data.unitNumber || data.unitNumber.trim() === '') {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['unitNumber'],
        message: 'Unit Number is required for Units',
      });
    }
  } else if (data.type === 'owner') {
    if (!data.email || data.email.trim() === '') {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['email'],
        message: 'Email is required for Owners',
      });
    }
    if (!data.phone || data.phone.trim() === '') {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['phone'],
        message: 'Phone is required for Owners',
      });
    }
  } else if (data.type === 'fee') {
    if (!data.amount) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['amount'],
        message: 'Amount is required for Fees',
      });
    }
    if (!data.billingMonth || data.billingMonth.trim() === '') {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['billingMonth'],
        message: 'Billing Month is required for Fees',
      });
    }
  } else if (data.type === 'maintenance') {
    if (!data.location || data.location.trim() === '') {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['location'],
        message: 'Location is required for Maintenance requests',
      });
    }
  }
});

export type ItemFormData = z.infer<typeof itemSchema>;

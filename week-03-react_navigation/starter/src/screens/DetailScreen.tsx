// src/screens/DetailScreen.tsx
// Pantalla de detalle — muestra toda la información del elemento seleccionado
// Los params llegan tipados del Stack Navigator

import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../theme';
import type { HomeStackParamList } from '../navigation/types';

type DetailScreenProps = NativeStackScreenProps<HomeStackParamList, 'HomeDetail'>;

/** Colores por estado */
const STATUS_COLORS: Record<string, string> = {
  ocupado: COLORS.info,
  disponible: COLORS.success,
  'en mantenimiento': COLORS.warning,
  pagado: COLORS.success,
  pendiente: COLORS.warning,
  vencido: COLORS.error,
  abierta: COLORS.warning,
  'en progreso': COLORS.info,
  completada: COLORS.success,
  urgente: COLORS.error,
  alta: COLORS.warning,
  media: COLORS.info,
  baja: COLORS.success,
};

/** Emoji por tipo */
const TYPE_EMOJI: Record<string, string> = {
  unit: '🏢',
  owner: '👤',
  fee: '💰',
  maintenance: '🔧',
};

const TYPE_LABEL: Record<string, string> = {
  unit: 'Unidad',
  owner: 'Propietario',
  fee: 'Cuota',
  maintenance: 'Mantenimiento',
};

export function DetailScreen({ route }: DetailScreenProps): React.JSX.Element {
  const {
    id, name, description, type,
    unitNumber, floor, areaSqm, unitStatus,
    email, phone, ownedUnits,
    amount, feeCategory, billingMonth, paymentStatus,
    location, priority, maintenanceStatus, reportedDate,
  } = route.params;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      {/* Encabezado */}
      <View style={styles.headerRow}>
        <Text style={styles.emoji}>{TYPE_EMOJI[type]}</Text>
        <View style={styles.headerInfo}>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.description}>{description}</Text>
        </View>
      </View>

      {/* Badges */}
      <View style={styles.badgeRow}>
        <View style={styles.typeBadge}>
          <Text style={styles.typeBadgeText}>{TYPE_LABEL[type]}</Text>
        </View>
        <View style={styles.idBadge}>
          <Text style={styles.idBadgeText}>ID: {id}</Text>
        </View>
      </View>

      {/* Campos de Unidad */}
      {type === 'unit' && (
        <>
          <Field label="Número de Unidad" value={unitNumber ?? '—'} />
          <Field label="Piso" value={floor?.toString() ?? '—'} />
          <Field label="Área" value={areaSqm ? `${areaSqm} m²` : '—'} />
          {unitStatus && <StatusField label="Estado" status={unitStatus} />}
        </>
      )}

      {/* Campos de Propietario */}
      {type === 'owner' && (
        <>
          <Field label="Correo Electrónico" value={email ?? '—'} />
          <Field label="Teléfono" value={phone ?? '—'} />
          <Field label="Unidades" value={ownedUnits?.join(', ') ?? '—'} />
        </>
      )}

      {/* Campos de Cuota */}
      {type === 'fee' && (
        <>
          <Field
            label="Monto"
            value={amount ? `$${amount.toLocaleString('es-CO')} COP` : '—'}
            highlight
          />
          <Field label="Categoría" value={feeCategory ?? '—'} />
          <Field label="Mes de Facturación" value={billingMonth ?? '—'} />
          {paymentStatus && <StatusField label="Estado de Pago" status={paymentStatus} />}
        </>
      )}

      {/* Campos de Mantenimiento */}
      {type === 'maintenance' && (
        <>
          <Field label="Ubicación" value={location ?? '—'} />
          <Field label="Fecha de Reporte" value={reportedDate ?? '—'} />
          {priority && <StatusField label="Prioridad" status={priority} />}
          {maintenanceStatus && <StatusField label="Estado" status={maintenanceStatus} />}
        </>
      )}
    </ScrollView>
  );
}

/** Componente reutilizable para un campo de detalle */
function Field({ label, value, highlight }: {
  label: string;
  value: string;
  highlight?: boolean;
}): React.JSX.Element {
  return (
    <View style={styles.field}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <Text style={[styles.fieldValue, highlight && styles.fieldHighlight]}>
        {value}
      </Text>
    </View>
  );
}

/** Componente para campos con badge de estado coloreado */
function StatusField({ label, status }: {
  label: string;
  status: string;
}): React.JSX.Element {
  const color = STATUS_COLORS[status] ?? COLORS.textSecondary;
  return (
    <View style={styles.field}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <View style={[styles.statusBadge, { backgroundColor: `${color}22` }]}>
        <Text style={[styles.statusText, { color }]}>{status}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: SPACING.base,
    gap: SPACING.md,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: SPACING.xs,
  },
  emoji: {
    fontSize: 40,
    marginRight: SPACING.md,
  },
  headerInfo: {
    flex: 1,
  },
  name: {
    fontSize: TYPOGRAPHY.size.xl,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },
  description: {
    fontSize: TYPOGRAPHY.size.base,
    color: COLORS.textSecondary,
    lineHeight: 22,
  },
  badgeRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginBottom: SPACING.sm,
  },
  typeBadge: {
    backgroundColor: COLORS.surfaceAlt,
    borderRadius: RADIUS.sm,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
  },
  typeBadgeText: {
    fontSize: TYPOGRAPHY.size.xs,
    fontWeight: TYPOGRAPHY.weight.medium,
    color: COLORS.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  idBadge: {
    backgroundColor: COLORS.accentDim,
    borderRadius: RADIUS.full,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
  },
  idBadgeText: {
    fontSize: TYPOGRAPHY.size.xs,
    fontWeight: TYPOGRAPHY.weight.medium,
    color: COLORS.accent,
  },
  field: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    padding: SPACING.base,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  fieldLabel: {
    fontSize: TYPOGRAPHY.size.sm,
    fontWeight: TYPOGRAPHY.weight.medium,
    color: COLORS.textSecondary,
    marginBottom: SPACING.xs,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  fieldValue: {
    fontSize: TYPOGRAPHY.size.base,
    color: COLORS.textPrimary,
  },
  fieldHighlight: {
    fontSize: TYPOGRAPHY.size.lg,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.accent,
  },
  statusBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
    borderRadius: RADIUS.full,
  },
  statusText: {
    fontSize: TYPOGRAPHY.size.sm,
    fontWeight: TYPOGRAPHY.weight.semibold,
    textTransform: 'capitalize',
  },
});

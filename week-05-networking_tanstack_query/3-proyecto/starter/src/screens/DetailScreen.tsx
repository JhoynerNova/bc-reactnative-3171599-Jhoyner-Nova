// src/screens/DetailScreen.tsx
// Detail screen showing full attributes of a building resource fetched from the API.

import React from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRoute, type RouteProp } from '@react-navigation/native';

import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../theme';
import type { RootStackParamList } from '../navigation/types';
import { useItemById } from '../hooks/useItems';

type DetailRouteProp = RouteProp<RootStackParamList, 'Detail'>;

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

const TYPE_EMOJI: Record<string, string> = {
  unit: '🏢',
  owner: '👤',
  fee: '💰',
  maintenance: '🔧',
};

const TYPE_LABEL: Record<string, string> = {
  unit: 'Unit',
  owner: 'Owner',
  fee: 'Fee',
  maintenance: 'Maintenance Request',
};

export function DetailScreen(): React.JSX.Element {
  const route = useRoute<DetailRouteProp>();
  const { id, name } = route.params;

  const { data: item, isLoading, isError, refetch } = useItemById(id);

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={COLORS.accent} />
        <Text style={styles.loadingText}>Fetching item details...</Text>
      </View>
    );
  }

  if (isError) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>❌ Could not load details</Text>
        <Pressable style={styles.retryButton} onPress={() => refetch()}>
          <Text style={styles.retryButtonText}>Retry</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.hero}>
        <View style={styles.heroIcon}>
          <Text style={styles.heroLetter}>
            {item ? (TYPE_EMOJI[item.type] || '❓') : name.charAt(0)}
          </Text>
        </View>
        <Text style={styles.title}>{item?.name || name}</Text>
        <Text style={styles.idBadge}>ID: {id}</Text>
      </View>

      {!item ? (
        <View style={styles.infoBox}>
          <Text style={styles.infoText}>No data returned from API.</Text>
        </View>
      ) : (
        <View style={styles.fieldsCard}>
          <FieldRow label="Description" value={item.description} />
          
          {/* Unit details */}
          {item.type === 'unit' && (
            <>
              <FieldRow label="Unit Number" value={item.unitNumber ?? '—'} />
              <FieldRow label="Floor" value={item.floor?.toString() ?? '—'} />
              <FieldRow label="Area" value={item.areaSqm ? `${item.areaSqm} m²` : '—'} />
              {item.unitStatus && <StatusFieldRow label="Status" status={item.unitStatus} />}
            </>
          )}

          {/* Owner details */}
          {item.type === 'owner' && (
            <>
              <FieldRow label="Email Address" value={item.email ?? '—'} />
              <FieldRow label="Phone Number" value={item.phone ?? '—'} />
              <FieldRow label="Owned Units" value={item.ownedUnits?.join(', ') ?? '—'} />
            </>
          )}

          {/* Fee details */}
          {item.type === 'fee' && (
            <>
              <FieldRow
                label="Amount"
                value={item.amount ? `$${item.amount.toLocaleString()} COP` : '—'}
                highlight
              />
              <FieldRow label="Category" value={item.feeCategory ?? '—'} />
              <FieldRow label="Billing Month" value={item.billingMonth ?? '—'} />
              {item.paymentStatus && <StatusFieldRow label="Payment Status" status={item.paymentStatus} />}
            </>
          )}

          {/* Maintenance details */}
          {item.type === 'maintenance' && (
            <>
              <FieldRow label="Location" value={item.location ?? '—'} />
              <FieldRow label="Reported Date" value={item.reportedDate ?? '—'} />
              {item.priority && <StatusFieldRow label="Priority" status={item.priority} />}
              {item.maintenanceStatus && <StatusFieldRow label="Status" status={item.maintenanceStatus} />}
            </>
          )}
        </View>
      )}
    </ScrollView>
  );
}

function FieldRow({ label, value, highlight }: {
  label: string;
  value: string;
  highlight?: boolean;
}): React.JSX.Element {
  return (
    <View style={styles.fieldRow}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <Text style={[styles.fieldValue, highlight && styles.fieldHighlight]}>
        {value}
      </Text>
    </View>
  );
}

function StatusFieldRow({ label, status }: {
  label: string;
  status: string;
}): React.JSX.Element {
  const color = STATUS_COLORS[status] ?? COLORS.textSecondary;
  return (
    <View style={styles.fieldRow}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <View style={[styles.statusBadge, { backgroundColor: `${color}22` }]}>
        <Text style={[styles.statusText, { color }]}>{status}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: SPACING.base, gap: SPACING.lg, paddingBottom: SPACING.xxl },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.md,
    backgroundColor: COLORS.background,
  },
  loadingText: {
    fontSize: TYPOGRAPHY.size.base,
    color: COLORS.textSecondary,
  },
  hero: { alignItems: 'center', gap: SPACING.sm, marginTop: SPACING.md },
  heroIcon: {
    width: 88,
    height: 88,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.surfaceAlt,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroLetter: { fontSize: 36 },
  title: {
    fontSize: TYPOGRAPHY.size.xl,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.textPrimary,
    textAlign: 'center',
  },
  idBadge: {
    fontSize: TYPOGRAPHY.size.xs,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  infoBox: {
    backgroundColor: COLORS.surfaceAlt,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.base,
  },
  infoText: {
    fontSize: TYPOGRAPHY.size.sm,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  fieldsCard: {
    backgroundColor: COLORS.surfaceAlt,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.base,
    gap: SPACING.md,
  },
  fieldRow: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
    paddingBottom: SPACING.sm,
  },
  fieldLabel: {
    fontSize: TYPOGRAPHY.size.xs,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 4,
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
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: RADIUS.full,
    marginTop: 2,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  errorText: {
    fontSize: TYPOGRAPHY.size.lg,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.error,
  },
  retryButton: {
    backgroundColor: COLORS.accent,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    marginTop: SPACING.sm,
  },
  retryButtonText: {
    fontSize: TYPOGRAPHY.size.base,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.background,
  },
});

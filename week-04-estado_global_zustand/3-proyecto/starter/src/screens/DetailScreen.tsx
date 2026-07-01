// src/screens/DetailScreen.tsx
// Detail screen showing full attributes of a building resource and allowing it to be saved/unsaved.

import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRoute, type RouteProp } from '@react-navigation/native';

import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../theme';
import type { HomeStackParamList } from '../navigation/types';
import { useSavedStore } from '../stores/savedStore';
import { ITEMS } from '../data/mockData';
import type { Item } from '../types';

type DetailRouteProp = RouteProp<HomeStackParamList, 'HomeDetail'>;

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
  const { id } = route.params;

  const item: Item | undefined = ITEMS.find((i) => i.id === id);

  const isSaved = useSavedStore((state) => state.isItemSaved(id));
  const addItem = useSavedStore((state) => state.addItem);
  const removeItem = useSavedStore((state) => state.removeItem);

  const handleToggleSave = (): void => {
    if (isSaved) {
      removeItem(id);
    } else if (item) {
      addItem(item);
    }
  };

  if (!item) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Item not found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.headerRow}>
        <Text style={styles.emoji}>{TYPE_EMOJI[item.type]}</Text>
        <View style={styles.headerInfo}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.description}>{item.description}</Text>
        </View>
      </View>

      <View style={styles.badgeRow}>
        <View style={styles.typeBadge}>
          <Text style={styles.typeBadgeText}>{TYPE_LABEL[item.type]}</Text>
        </View>
        <View style={styles.idBadge}>
          <Text style={styles.idBadgeText}>ID: {item.id}</Text>
        </View>
      </View>

      {/* Unit details */}
      {item.type === 'unit' && (
        <>
          <Field label="Unit Number" value={item.unitNumber ?? '—'} />
          <Field label="Floor" value={item.floor?.toString() ?? '—'} />
          <Field label="Area" value={item.areaSqm ? `${item.areaSqm} m²` : '—'} />
          {item.unitStatus && <StatusField label="Status" status={item.unitStatus} />}
        </>
      )}

      {/* Owner details */}
      {item.type === 'owner' && (
        <>
          <Field label="Email Address" value={item.email ?? '—'} />
          <Field label="Phone Number" value={item.phone ?? '—'} />
          <Field label="Owned Units" value={item.ownedUnits?.join(', ') ?? '—'} />
        </>
      )}

      {/* Fee details */}
      {item.type === 'fee' && (
        <>
          <Field
            label="Amount"
            value={item.amount ? `$${item.amount.toLocaleString()} COP` : '—'}
            highlight
          />
          <Field label="Category" value={item.feeCategory ?? '—'} />
          <Field label="Billing Month" value={item.billingMonth ?? '—'} />
          {item.paymentStatus && <StatusField label="Payment Status" status={item.paymentStatus} />}
        </>
      )}

      {/* Maintenance details */}
      {item.type === 'maintenance' && (
        <>
          <Field label="Location" value={item.location ?? '—'} />
          <Field label="Reported Date" value={item.reportedDate ?? '—'} />
          {item.priority && <StatusField label="Priority" status={item.priority} />}
          {item.maintenanceStatus && <StatusField label="Status" status={item.maintenanceStatus} />}
        </>
      )}

      <Pressable
        style={({ pressed }) => [
          styles.saveButton,
          isSaved && styles.saveButtonActive,
          pressed && styles.saveButtonPressed,
        ]}
        onPress={handleToggleSave}
        testID="save-button"
      >
        <Text style={[styles.saveButtonText, isSaved && styles.saveButtonTextActive]}>
          {isSaved ? '★ Saved (Tap to Remove)' : '☆ Save to Attention List'}
        </Text>
      </Pressable>
    </ScrollView>
  );
}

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
  errorContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: TYPOGRAPHY.size.base,
    fontWeight: TYPOGRAPHY.weight.regular,
    color: COLORS.error,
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
    backgroundColor: COLORS.surfaceAlt,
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
  saveButton: {
    backgroundColor: COLORS.surfaceAlt,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingVertical: SPACING.md,
    alignItems: 'center',
    marginTop: SPACING.lg,
    marginBottom: SPACING.lg,
  },
  saveButtonActive: {
    backgroundColor: COLORS.accent,
    borderColor: COLORS.accent,
  },
  saveButtonPressed: {
    opacity: 0.7,
  },
  saveButtonText: {
    fontSize: TYPOGRAPHY.size.base,
    fontWeight: TYPOGRAPHY.weight.semibold,
    color: COLORS.textPrimary,
  },
  saveButtonTextActive: {
    color: COLORS.background,
  },
});

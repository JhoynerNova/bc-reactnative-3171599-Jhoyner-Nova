import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Item } from '../types';
import { COLORS, TYPOGRAPHY, SPACING, RADIUS } from '../theme';

interface ItemCardProps {
  item: Item;
  onPress: (item: Item) => void;
}

/** Mapeo de tipo de recurso a emoji para identificación visual rápida */
const TYPE_EMOJI: Record<Item['type'], string> = {
  unit: '🏢',
  owner: '👤',
  fee: '💰',
  maintenance: '🔧',
};

/** Mapeo de tipo de recurso a etiqueta legible */
const TYPE_LABEL: Record<Item['type'], string> = {
  unit: 'Unidad',
  owner: 'Propietario',
  fee: 'Cuota',
  maintenance: 'Mantenimiento',
};

/** Colores para los badges de estado */
const STATUS_COLORS: Record<string, string> = {
  // Unit status
  ocupado: COLORS.info,
  disponible: COLORS.success,
  'en mantenimiento': COLORS.warning,
  // Payment status
  pagado: COLORS.success,
  pendiente: COLORS.warning,
  vencido: COLORS.error,
  // Maintenance status
  abierta: COLORS.warning,
  'en progreso': COLORS.info,
  completada: COLORS.success,
  // Priority
  baja: COLORS.success,
  media: COLORS.info,
  alta: COLORS.warning,
  urgente: COLORS.error,
};

/**
 * Tarjeta reutilizable para mostrar un elemento del dominio.
 * Renderiza campos específicos según el tipo de recurso
 * (unit, owner, fee, maintenance).
 */
export function ItemCard({ item, onPress }: ItemCardProps): React.JSX.Element {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.card,
        pressed && styles.cardPressed,
      ]}
      onPress={() => onPress(item)}
      accessibilityRole="button"
      accessibilityLabel={item.name}
    >
      {/* Encabezado: emoji + nombre */}
      <View style={styles.header}>
        <Text style={styles.emoji}>{TYPE_EMOJI[item.type]}</Text>
        <View style={styles.headerText}>
          <Text style={styles.itemName}>{item.name}</Text>
          <Text style={styles.fieldText}>{item.description}</Text>
        </View>
      </View>

      {/* Campos específicos según el tipo */}
      {item.type === 'unit' && (
        <View style={styles.detailsRow}>
          <Text style={styles.fieldText}>Piso {item.floor} · {item.areaSqm} m²</Text>
          {item.unitStatus && (
            <View style={[styles.badge, { backgroundColor: `${STATUS_COLORS[item.unitStatus]}22` }]}>
              <Text style={[styles.badgeText, { color: STATUS_COLORS[item.unitStatus] }]}>
                {item.unitStatus}
              </Text>
            </View>
          )}
        </View>
      )}

      {item.type === 'owner' && (
        <View style={styles.detailsRow}>
          <Text style={styles.fieldText}>📧 {item.email}</Text>
          {item.ownedUnits && (
            <View style={[styles.badge, { backgroundColor: COLORS.accentDim }]}>
              <Text style={[styles.badgeText, { color: COLORS.accent }]}>
                {item.ownedUnits.length} unidad(es)
              </Text>
            </View>
          )}
        </View>
      )}

      {item.type === 'fee' && (
        <View style={styles.detailsRow}>
          <Text style={styles.amountText}>
            ${item.amount?.toLocaleString('es-CO')} COP
          </Text>
          {item.paymentStatus && (
            <View style={[styles.badge, { backgroundColor: `${STATUS_COLORS[item.paymentStatus]}22` }]}>
              <Text style={[styles.badgeText, { color: STATUS_COLORS[item.paymentStatus] }]}>
                {item.paymentStatus}
              </Text>
            </View>
          )}
        </View>
      )}

      {item.type === 'maintenance' && (
        <View style={styles.detailsRow}>
          <Text style={styles.fieldText}>📍 {item.location}</Text>
          {item.priority && (
            <View style={[styles.badge, { backgroundColor: `${STATUS_COLORS[item.priority]}22` }]}>
              <Text style={[styles.badgeText, { color: STATUS_COLORS[item.priority] }]}>
                {item.priority}
              </Text>
            </View>
          )}
        </View>
      )}

      {/* Badge de tipo de recurso */}
      <View style={styles.typeTag}>
        <Text style={styles.typeTagText}>{TYPE_LABEL[item.type]}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    padding: SPACING.base,
    marginHorizontal: SPACING.base,
    marginVertical: SPACING.xs,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  cardPressed: {
    backgroundColor: COLORS.surfaceAlt,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: SPACING.sm,
  },
  emoji: {
    fontSize: 28,
    marginRight: SPACING.sm,
  },
  headerText: {
    flex: 1,
  },
  itemName: {
    fontSize: TYPOGRAPHY.size.md,
    fontWeight: TYPOGRAPHY.weight.semibold,
    color: COLORS.textPrimary,
    marginBottom: 2,
  },
  fieldText: {
    fontSize: TYPOGRAPHY.size.sm,
    color: COLORS.textSecondary,
    marginBottom: 2,
  },
  amountText: {
    fontSize: TYPOGRAPHY.size.base,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.accent,
  },
  detailsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: SPACING.xs,
  },
  badge: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
    borderRadius: RADIUS.full,
  },
  badgeText: {
    fontSize: TYPOGRAPHY.size.xs,
    fontWeight: TYPOGRAPHY.weight.semibold,
    textTransform: 'capitalize',
  },
  typeTag: {
    alignSelf: 'flex-start',
    marginTop: SPACING.sm,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.surfaceAlt,
  },
  typeTagText: {
    fontSize: TYPOGRAPHY.size.xs,
    fontWeight: TYPOGRAPHY.weight.medium,
    color: COLORS.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
});

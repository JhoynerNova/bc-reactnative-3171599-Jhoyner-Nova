// src/screens/FavoritesScreen.tsx
// Pestaña de elementos prioritarios del edificio

import { FlatList, StyleSheet, Text, View } from 'react-native';

import { FAVORITES } from '../data/mockData';
import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../theme';
import type { Item } from '../types';

/** Emoji por tipo de recurso */
const TYPE_EMOJI: Record<Item['type'], string> = {
  unit: '🏢',
  owner: '👤',
  fee: '💰',
  maintenance: '🔧',
};

/** Colores de estado */
const STATUS_COLORS: Record<string, string> = {
  ocupado: COLORS.info,
  disponible: COLORS.success,
  'en mantenimiento': COLORS.warning,
  pagado: COLORS.success,
  pendiente: COLORS.warning,
  vencido: COLORS.error,
  urgente: COLORS.error,
  alta: COLORS.warning,
  media: COLORS.info,
  baja: COLORS.success,
  abierta: COLORS.warning,
  'en progreso': COLORS.info,
  completada: COLORS.success,
};

function getStatusText(item: Item): string | undefined {
  if (item.type === 'unit') return item.unitStatus;
  if (item.type === 'fee') return item.paymentStatus;
  if (item.type === 'maintenance') return item.priority;
  return undefined;
}

export function FavoritesScreen(): React.JSX.Element {
  function renderFavorite({ item }: { item: Item }): React.JSX.Element {
    const status = getStatusText(item);
    const statusColor = status ? STATUS_COLORS[status] : undefined;

    return (
      <View style={styles.card}>
        <Text style={styles.starIcon}>⭐</Text>
        <View style={styles.cardContent}>
          <View style={styles.cardHeader}>
            <Text style={styles.emoji}>{TYPE_EMOJI[item.type]}</Text>
            <Text style={styles.itemName}>{item.name}</Text>
          </View>
          <Text style={styles.itemDescription} numberOfLines={2}>
            {item.description}
          </Text>
          {status && statusColor && (
            <View style={[styles.statusBadge, { backgroundColor: `${statusColor}22` }]}>
              <Text style={[styles.statusText, { color: statusColor }]}>
                {status}
              </Text>
            </View>
          )}
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={FAVORITES}
        keyExtractor={(item) => item.id}
        renderItem={renderFavorite}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              No tienes elementos prioritarios todavía
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  list: {
    padding: SPACING.base,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    padding: SPACING.base,
    borderWidth: 1,
    borderColor: COLORS.border,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: SPACING.md,
  },
  starIcon: {
    fontSize: TYPOGRAPHY.size.lg,
    marginTop: 2,
  },
  cardContent: {
    flex: 1,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
    marginBottom: SPACING.xs,
  },
  emoji: {
    fontSize: 18,
  },
  itemName: {
    fontSize: TYPOGRAPHY.size.base,
    fontWeight: TYPOGRAPHY.weight.semibold,
    color: COLORS.textPrimary,
    flex: 1,
  },
  itemDescription: {
    fontSize: TYPOGRAPHY.size.sm,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
  statusBadge: {
    alignSelf: 'flex-start',
    marginTop: SPACING.sm,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
    borderRadius: RADIUS.full,
  },
  statusText: {
    fontSize: TYPOGRAPHY.size.xs,
    fontWeight: TYPOGRAPHY.weight.semibold,
    textTransform: 'capitalize',
  },
  separator: {
    height: SPACING.sm,
  },
  emptyContainer: {
    paddingTop: SPACING.xxl,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: TYPOGRAPHY.size.base,
    color: COLORS.textMuted,
  },
});

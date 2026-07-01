// src/screens/HomeScreen.tsx
// Home screen: listing building resources from the mock API.
// Features useItems query hook with loading, error, empty states and pull-to-refresh.

import React from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
  type ListRenderItem,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../theme';
import type { Item } from '../types';
import type { RootStackParamList } from '../navigation/types';
import { useItems } from '../hooks/useItems';

type HomeNavProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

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
  maintenance: 'Maintenance',
};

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

interface ItemCardProps {
  item: Item;
  onPress: () => void;
}

function ItemCard({ item, onPress }: ItemCardProps): React.JSX.Element {
  let statusText = '';
  if (item.type === 'unit' && item.unitStatus) statusText = item.unitStatus;
  else if (item.type === 'fee' && item.paymentStatus) statusText = item.paymentStatus;
  else if (item.type === 'maintenance' && item.maintenanceStatus) statusText = item.maintenanceStatus;

  const statusColor = statusText ? (STATUS_COLORS[statusText] ?? COLORS.textSecondary) : null;

  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && { opacity: 0.7 }]}
      onPress={onPress}
      testID={`item-card-${item.id}`}
    >
      <View style={styles.cardAvatar}>
        <Text style={styles.cardAvatarText}>
          {TYPE_EMOJI[item.type] || '❓'}
        </Text>
      </View>
      <View style={styles.cardContent}>
        <View style={styles.cardHeader}>
          <Text style={styles.typeTag}>{TYPE_LABEL[item.type]}</Text>
          {statusText ? (
            <View style={[styles.statusBadge, { backgroundColor: `${statusColor}22` }]}>
              <Text style={[styles.statusText, { color: statusColor || COLORS.textSecondary }]}>
                {statusText}
              </Text>
            </View>
          ) : null}
        </View>

        <Text style={styles.cardTitle} numberOfLines={1}>
          {item.name}
        </Text>
        {item.description && (
          <Text style={styles.cardSubtitle} numberOfLines={2}>
            {item.description}
          </Text>
        )}

        {/* Extra building metadata */}
        {item.type === 'unit' && (
          <Text style={styles.extraDetail}>
            Floor {item.floor} · {item.areaSqm} m²
          </Text>
        )}
        {item.type === 'owner' && (
          <Text style={styles.extraDetail}>
            {item.email}
          </Text>
        )}
        {item.type === 'fee' && (
          <Text style={styles.extraDetailHighlight}>
            ${item.amount?.toLocaleString()} COP
          </Text>
        )}
        {item.type === 'maintenance' && (
          <Text style={styles.extraDetail}>
            {item.location} · {item.priority}
          </Text>
        )}
      </View>
      <Text style={styles.chevron}>›</Text>
    </Pressable>
  );
}

export function HomeScreen(): React.JSX.Element {
  const navigation = useNavigation<HomeNavProp>();
  const { data, isLoading, isError, isFetching, refetch, error } = useItems();

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={COLORS.accent} />
        <Text style={styles.loadingText}>Fetching building data...</Text>
      </View>
    );
  }

  if (isError) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>❌ Could not load items</Text>
        <Text style={styles.errorDetail}>{(error as Error)?.message}</Text>
        <Pressable style={styles.retryButton} onPress={() => refetch()}>
          <Text style={styles.retryButtonText}>Retry</Text>
        </Pressable>
      </View>
    );
  }

  const renderItem: ListRenderItem<Item> = ({ item }) => (
    <ItemCard
      item={item}
      onPress={() =>
        navigation.navigate('Detail', {
          id: item.id,
          name: String(item.name),
        })
      }
    />
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        onRefresh={() => refetch()}
        refreshing={isFetching && !isLoading}
        ListEmptyComponent={
          <View style={styles.centered}>
            <Text style={styles.emptyText}>No items available.</Text>
          </View>
        }
        ListHeaderComponent={
          <Text style={styles.countLabel}>
            {data?.length || 0} item{data?.length !== 1 ? 's' : ''} in Building API
          </Text>
        }
      />

      {/* Floating Action Button for item creation */}
      <Pressable
        style={styles.fab}
        onPress={() => navigation.navigate('Create')}
        testID="create-item-button"
      >
        <Text style={styles.fabText}>+</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  list: { padding: SPACING.base, paddingBottom: SPACING.xl },
  separator: { height: SPACING.sm },
  countLabel: {
    fontSize: TYPOGRAPHY.size.xs,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: SPACING.sm,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surfaceAlt,
    borderRadius: RADIUS.md,
    padding: SPACING.base,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: SPACING.md,
  },
  cardAvatar: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardAvatarText: { fontSize: 22 },
  cardContent: { flex: 1, gap: 2 },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 2,
  },
  typeTag: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  statusBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: RADIUS.full,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  cardTitle: {
    fontSize: TYPOGRAPHY.size.base,
    fontWeight: TYPOGRAPHY.weight.semibold,
    color: COLORS.textPrimary,
  },
  cardSubtitle: {
    fontSize: TYPOGRAPHY.size.sm,
    fontWeight: TYPOGRAPHY.weight.regular,
    color: COLORS.textSecondary,
  },
  extraDetail: {
    fontSize: 12,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  extraDetailHighlight: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.accent,
    marginTop: 2,
  },
  chevron: {
    fontSize: TYPOGRAPHY.size.lg,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.textMuted,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.md,
    padding: SPACING.lg,
    backgroundColor: COLORS.background,
  },
  loadingText: {
    fontSize: TYPOGRAPHY.size.base,
    color: COLORS.textSecondary,
  },
  errorText: {
    fontSize: TYPOGRAPHY.size.lg,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.error,
  },
  errorDetail: {
    fontSize: TYPOGRAPHY.size.sm,
    color: COLORS.textMuted,
    textAlign: 'center',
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
  emptyText: {
    fontSize: TYPOGRAPHY.size.base,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  fab: {
    position: 'absolute',
    right: SPACING.lg,
    bottom: SPACING.lg,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.accent,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  fabText: {
    fontSize: 28,
    color: COLORS.background,
    fontWeight: 'bold',
  },
});

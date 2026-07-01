// src/screens/HomeScreen.tsx
// Home screen: listing building resources sorted and styled according to MMKV preferences.
// Displays an offline cache banner when data is loaded from AsyncStorage cache.

import React, { useCallback } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import type { HomeScreenProps } from '../navigation/types';
import { useItems } from '../hooks/useItems';
import { usePreferences } from '../hooks/usePreferences';
import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../theme';
import type { Item } from '../types';

const TYPE_EMOJI: Record<string, string> = {
  unit: '🏢',
  owner: '👤',
  fee: '💰',
  maintenance: '🔧',
};

interface ItemRowProps {
  item: Item;
  compact: boolean;
}

function ItemRow({ item, compact }: ItemRowProps): React.JSX.Element {
  return (
    <View style={[styles.row, compact && styles.rowCompact]}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{TYPE_EMOJI[item.type] || '❓'}</Text>
      </View>
      <View style={styles.rowContent}>
        <Text style={styles.rowTitle} numberOfLines={compact ? 1 : 2}>
          {item.name}
        </Text>
        {!compact && item.description && (
          <Text style={styles.rowBody} numberOfLines={2}>
            {item.description}
          </Text>
        )}
      </View>
    </View>
  );
}

export function HomeScreen({ navigation }: HomeScreenProps): React.JSX.Element {
  const { data, isLoading, isError, refetch, isFetching } = useItems();
  const { sortOrder, compactMode } = usePreferences();

  // Apply sorting preference from MMKV store
  const sortedItems = React.useMemo(() => {
    if (!data?.items) return [];
    return [...data.items].sort((a, b) =>
      sortOrder === 'asc'
        ? a.name.localeCompare(b.name)
        : b.name.localeCompare(a.name)
    );
  }, [data?.items, sortOrder]);

  const renderItem = useCallback(
    ({ item }: { item: Item }) => (
      <ItemRow item={item} compact={compactMode} />
    ),
    [compactMode]
  );

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={COLORS.accent} />
      </View>
    );
  }

  if (isError && !data) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>Offline and no cached data available.</Text>
        <Pressable style={styles.retryBtn} onPress={() => refetch()}>
          <Text style={styles.retryText}>Retry</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Offline banner displayed when data source is AsyncStorage cache */}
      {data?.source === 'cache' && (
        <View style={styles.offlineBanner}>
          <Text style={styles.offlineText}>
            ⚠️ Offline — Showing locally cached data
          </Text>
        </View>
      )}

      <FlatList
        data={sortedItems}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        onRefresh={() => refetch()}
        refreshing={isFetching && !isLoading}
        ListHeaderComponent={
          <View style={styles.listHeader}>
            <Text style={styles.listHeaderText}>
              {sortedItems.length} items · Sort: {sortOrder === 'asc' ? 'A→Z' : 'Z→A'}
              {compactMode ? ' · Compact' : ''}
            </Text>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.centered}>
            <Text style={styles.emptyText}>No items available.</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: SPACING.md },
  list: { paddingVertical: SPACING.sm },
  listHeader: { paddingHorizontal: SPACING.base, paddingVertical: SPACING.xs },
  listHeaderText: {
    fontSize: TYPOGRAPHY.size.xs,
    color: COLORS.textSecondary,
    fontWeight: TYPOGRAPHY.weight.medium,
  },
  separator: { height: 1, backgroundColor: COLORS.border, marginHorizontal: SPACING.base },
  offlineBanner: {
    backgroundColor: '#78350f',
    paddingHorizontal: SPACING.base,
    paddingVertical: SPACING.sm,
  },
  offlineText: {
    fontSize: TYPOGRAPHY.size.xs,
    color: '#fbbf24',
    fontWeight: TYPOGRAPHY.weight.bold,
  },
  errorText: {
    fontSize: TYPOGRAPHY.size.base,
    color: COLORS.error,
    textAlign: 'center',
  },
  retryBtn: {
    backgroundColor: COLORS.accent,
    borderRadius: RADIUS.sm,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
  },
  retryText: {
    fontSize: TYPOGRAPHY.size.base,
    color: COLORS.background,
    fontWeight: '700',
  },
  row: {
    flexDirection: 'row',
    paddingHorizontal: SPACING.base,
    paddingVertical: SPACING.base,
    alignItems: 'center',
    gap: SPACING.sm,
  },
  rowCompact: { paddingVertical: SPACING.sm },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.surfaceAlt,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  avatarText: { fontSize: 20 },
  rowContent: { flex: 1, gap: 2 },
  rowTitle: {
    fontSize: TYPOGRAPHY.size.base,
    fontWeight: TYPOGRAPHY.weight.semibold,
    color: COLORS.textPrimary,
  },
  rowBody: {
    fontSize: TYPOGRAPHY.size.sm,
    color: COLORS.textSecondary,
  },
  emptyText: {
    fontSize: TYPOGRAPHY.size.base,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
});

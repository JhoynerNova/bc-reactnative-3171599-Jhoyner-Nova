// src/screens/HomeScreen.tsx
// Lista principal de elementos del edificio con navegación a detalle

import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { ITEMS } from '../data/mockData';
import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../theme';
import type { Item } from '../types';
import type { HomeStackParamList } from '../navigation/types';

type HomeScreenNavigationProp = NativeStackNavigationProp<
  HomeStackParamList,
  'HomeList'
>;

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
  abierta: COLORS.warning,
  'en progreso': COLORS.info,
  completada: COLORS.success,
  urgente: COLORS.error,
  alta: COLORS.warning,
  media: COLORS.info,
  baja: COLORS.success,
};

export function HomeScreen(): React.JSX.Element {
  const navigation = useNavigation<HomeScreenNavigationProp>();

  function handleItemPress(item: Item): void {
    navigation.navigate('HomeDetail', {
      id: item.id,
      name: item.name,
      description: item.description,
      type: item.type,
      unitNumber: item.unitNumber,
      floor: item.floor,
      areaSqm: item.areaSqm,
      unitStatus: item.unitStatus,
      email: item.email,
      phone: item.phone,
      ownedUnits: item.ownedUnits,
      amount: item.amount,
      feeCategory: item.feeCategory,
      billingMonth: item.billingMonth,
      paymentStatus: item.paymentStatus,
      location: item.location,
      priority: item.priority,
      maintenanceStatus: item.maintenanceStatus,
      reportedDate: item.reportedDate,
    });
  }

  /** Obtiene el badge de estado según el tipo */
  function getStatusText(item: Item): string | undefined {
    if (item.type === 'unit') return item.unitStatus;
    if (item.type === 'fee') return item.paymentStatus;
    if (item.type === 'maintenance') return item.priority;
    return undefined;
  }

  function renderItem({ item }: { item: Item }): React.JSX.Element {
    const status = getStatusText(item);
    const statusColor = status ? STATUS_COLORS[status] : undefined;

    return (
      <Pressable
        style={({ pressed }) => [
          styles.card,
          pressed && styles.cardPressed,
        ]}
        onPress={() => handleItemPress(item)}
        testID={`item-${item.id}`}
      >
        <View style={styles.cardHeader}>
          <Text style={styles.emoji}>{TYPE_EMOJI[item.type]}</Text>
          <View style={styles.cardInfo}>
            <Text style={styles.itemName}>{item.name}</Text>
            <Text style={styles.itemDescription} numberOfLines={2}>
              {item.description}
            </Text>
          </View>
          <Text style={styles.chevron}>{'›'}</Text>
        </View>

        {/* Badge de estado */}
        {status && statusColor && (
          <View style={[styles.statusBadge, { backgroundColor: `${statusColor}22` }]}>
            <Text style={[styles.statusText, { color: statusColor }]}>
              {status}
            </Text>
          </View>
        )}
      </Pressable>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={ITEMS}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No hay elementos registrados</Text>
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
  },
  cardPressed: {
    opacity: 0.7,
    backgroundColor: COLORS.surfaceAlt,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  emoji: {
    fontSize: 26,
    marginRight: SPACING.sm,
    marginTop: 2,
  },
  cardInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: TYPOGRAPHY.size.md,
    fontWeight: TYPOGRAPHY.weight.semibold,
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },
  itemDescription: {
    fontSize: TYPOGRAPHY.size.sm,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
  chevron: {
    fontSize: TYPOGRAPHY.size.xl,
    color: COLORS.textMuted,
    marginLeft: SPACING.sm,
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

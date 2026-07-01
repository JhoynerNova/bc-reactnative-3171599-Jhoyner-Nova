// src/screens/EditScreen.tsx
// Screen to edit an existing Building Administration resource with validation.

import React, { useEffect } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useNavigation, useRoute, type RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../theme';
import type { RootStackParamList } from '../navigation/types';
import { FormField } from '../components/FormField';
import { itemSchema, type ItemFormData } from '../schemas/itemSchema';
import { useItemById, useUpdateItem } from '../hooks/useItems';

type EditNavProp = NativeStackNavigationProp<RootStackParamList, 'Edit'>;
type EditRouteProp = RouteProp<RootStackParamList, 'Edit'>;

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

export function EditScreen(): React.JSX.Element {
  const navigation = useNavigation<EditNavProp>();
  const route = useRoute<EditRouteProp>();
  const { id } = route.params;

  const { data: item, isLoading } = useItemById(id);
  const { mutate: updateItem, isPending } = useUpdateItem();

  const {
    control,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isDirty },
  } = useForm<ItemFormData>({
    resolver: zodResolver(itemSchema),
  });

  const selectedType = watch('type');

  useEffect(() => {
    if (item) {
      reset({
        name: item.name,
        description: item.description ?? '',
        type: item.type,
        unitNumber: item.unitNumber ?? '',
        floor: item.floor ?? 1,
        areaSqm: item.areaSqm ?? 50,
        email: item.email ?? '',
        phone: item.phone ?? '',
        amount: item.amount ?? 250000,
        feeCategory: item.feeCategory ?? 'administración',
        billingMonth: item.billingMonth ?? '2026-06',
        location: item.location ?? '',
        priority: item.priority ?? 'alta',
      });
    }
  }, [item, reset]);

  function onSubmit(data: ItemFormData): void {
    updateItem(
      {
        ...data,
        id: Number(id),
      },
      {
        onSuccess: () => navigation.goBack(),
      }
    );
  }

  const canSubmit = !isPending && isDirty;

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={COLORS.accent} />
        <Text style={styles.loadingText}>Loading resource details...</Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.headerInfo}>
          <Text style={styles.emojiText}>{item ? (TYPE_EMOJI[item.type] || '🏢') : '🏢'}</Text>
          <View>
            <Text style={styles.headerTitle}>Editing Resource</Text>
            <Text style={styles.headerSubtitle}>
              Type: {item ? TYPE_LABEL[item.type] : 'Unknown'} (ID: {id})
            </Text>
          </View>
        </View>

        {/* General Fields */}
        <FormField
          control={control}
          name="name"
          label="Name *"
          placeholder="Resource Name"
          returnKeyType="next"
          errorMessage={errors.name?.message}
        />

        <FormField
          control={control}
          name="description"
          label="Description"
          placeholder="Enter description..."
          multiline
          numberOfLines={3}
          textAlignVertical="top"
          errorMessage={errors.description?.message}
        />

        {/* Conditional Fields based on Type */}
        {selectedType === 'unit' && (
          <View style={styles.conditionalContainer}>
            <FormField
              control={control}
              name="unitNumber"
              label="Unit Number *"
              placeholder="e.g. 102"
              errorMessage={errors.unitNumber?.message}
            />
            <FormField
              control={control}
              name="floor"
              label="Floor"
              placeholder="e.g. 1"
              keyboardType="numeric"
              errorMessage={errors.floor?.message}
            />
            <FormField
              control={control}
              name="areaSqm"
              label="Area (m²)"
              placeholder="e.g. 70"
              keyboardType="numeric"
              errorMessage={errors.areaSqm?.message}
            />
          </View>
        )}

        {selectedType === 'owner' && (
          <View style={styles.conditionalContainer}>
            <FormField
              control={control}
              name="email"
              label="Email Address *"
              placeholder="owner@example.com"
              keyboardType="email-address"
              autoCapitalize="none"
              errorMessage={errors.email?.message}
            />
            <FormField
              control={control}
              name="phone"
              label="Phone Number *"
              placeholder="+57 300..."
              keyboardType="phone-pad"
              errorMessage={errors.phone?.message}
            />
          </View>
        )}

        {selectedType === 'fee' && (
          <View style={styles.conditionalContainer}>
            <FormField
              control={control}
              name="amount"
              label="Amount (COP) *"
              placeholder="e.g. 350000"
              keyboardType="numeric"
              errorMessage={errors.amount?.message}
            />
            <FormField
              control={control}
              name="feeCategory"
              label="Category"
              placeholder="e.g. administración"
              errorMessage={errors.feeCategory?.message}
            />
            <FormField
              control={control}
              name="billingMonth"
              label="Billing Month *"
              placeholder="YYYY-MM (e.g. 2026-06)"
              errorMessage={errors.billingMonth?.message}
            />
          </View>
        )}

        {selectedType === 'maintenance' && (
          <View style={styles.conditionalContainer}>
            <FormField
              control={control}
              name="location"
              label="Location *"
              placeholder="e.g. Torre A - Sótano"
              errorMessage={errors.location?.message}
            />
          </View>
        )}

        <View style={styles.actions}>
          <Pressable
            style={[styles.button, !canSubmit && styles.buttonDisabled]}
            onPress={handleSubmit(onSubmit)}
            disabled={!canSubmit}
            testID="submit-button"
          >
            {isPending ? (
              <ActivityIndicator size="small" color={COLORS.background} />
            ) : (
              <Text style={styles.buttonText}>Save Changes</Text>
            )}
          </Pressable>

          <Pressable style={styles.cancel} onPress={() => navigation.goBack()}>
            <Text style={styles.cancelText}>Cancel</Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: COLORS.background },
  container: { flex: 1 },
  content: { padding: SPACING.base, gap: SPACING.base, paddingBottom: SPACING.xxl },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: SPACING.md,
    backgroundColor: COLORS.background,
  },
  loadingText: {
    fontSize: TYPOGRAPHY.size.base,
    color: COLORS.textSecondary,
  },
  headerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.base,
    backgroundColor: COLORS.surfaceAlt,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    padding: SPACING.base,
    marginBottom: SPACING.xs,
  },
  emojiText: {
    fontSize: 32,
  },
  headerTitle: {
    fontSize: TYPOGRAPHY.size.lg,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.textPrimary,
  },
  headerSubtitle: {
    fontSize: TYPOGRAPHY.size.xs,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  conditionalContainer: {
    gap: SPACING.base,
    borderLeftWidth: 2,
    borderLeftColor: COLORS.border,
    paddingLeft: SPACING.base,
    marginTop: SPACING.xs,
  },
  actions: { gap: SPACING.sm, marginTop: SPACING.md },
  button: {
    backgroundColor: COLORS.accent,
    borderRadius: RADIUS.sm,
    padding: SPACING.base,
    alignItems: 'center',
  },
  buttonDisabled: { opacity: 0.45 },
  buttonText: {
    fontSize: TYPOGRAPHY.size.base,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.background,
  },
  cancel: { alignItems: 'center', padding: SPACING.sm },
  cancelText: {
    fontSize: TYPOGRAPHY.size.base,
    color: COLORS.textMuted,
  },
});

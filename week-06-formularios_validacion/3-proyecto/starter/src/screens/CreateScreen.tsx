// src/screens/CreateScreen.tsx
// Screen to create a new Building Administration resource with React Hook Form + Zod validation.

import React from 'react';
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
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../theme';
import type { RootStackParamList } from '../navigation/types';
import { FormField } from '../components/FormField';
import { itemSchema, type ItemFormData } from '../schemas/itemSchema';
import { useCreateItem } from '../hooks/useItems';
import type { ResourceType } from '../types';

type CreateNavProp = NativeStackNavigationProp<RootStackParamList, 'Create'>;

const TYPES: { value: ResourceType; label: string; icon: string }[] = [
  { value: 'unit', label: 'Unit', icon: '🏢' },
  { value: 'owner', label: 'Owner', icon: '👤' },
  { value: 'fee', label: 'Fee', icon: '💰' },
  { value: 'maintenance', label: 'Maint.', icon: '🔧' },
];

export function CreateScreen(): React.JSX.Element {
  const navigation = useNavigation<CreateNavProp>();
  const { mutate: createItem, isPending } = useCreateItem();

  const {
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<ItemFormData>({
    resolver: zodResolver(itemSchema),
    defaultValues: {
      name: '',
      description: '',
      type: 'unit',
      unitNumber: '',
      floor: 1,
      areaSqm: 50,
      email: '',
      phone: '',
      amount: 250000,
      feeCategory: 'administración',
      billingMonth: '2026-06',
      location: '',
      priority: 'alta',
    },
  });

  const selectedType = watch('type');

  function onSubmit(data: ItemFormData): void {
    createItem(
      {
        ...data,
      },
      {
        onSuccess: () => navigation.goBack(),
      }
    );
  }

  const canSubmit = !isPending;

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
        <Text style={styles.sectionLabel}>New Resource Details</Text>

        {/* Resource Type Selection */}
        <View style={styles.fieldGroup}>
          <Text style={styles.fieldGroupLabel}>Resource Type</Text>
          <View style={styles.typeRow}>
            {TYPES.map((t) => {
              const isSelected = selectedType === t.value;
              return (
                <Pressable
                  key={t.value}
                  style={[
                    styles.typeButton,
                    isSelected && styles.typeButtonSelected,
                  ]}
                  onPress={() => setValue('type', t.value)}
                >
                  <Text style={styles.typeButtonIcon}>{t.icon}</Text>
                  <Text
                    style={[
                      styles.typeButtonText,
                      isSelected && styles.typeButtonTextSelected,
                    ]}
                  >
                    {t.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        {/* General Fields */}
        <FormField
          control={control}
          name="name"
          label="Name *"
          placeholder="e.g. Apto 102 - Torre A"
          returnKeyType="next"
          errorMessage={errors.name?.message}
        />

        <FormField
          control={control}
          name="description"
          label="Description"
          placeholder="Detailed description..."
          multiline
          numberOfLines={3}
          textAlignVertical="top"
          errorMessage={errors.description?.message}
        />

        {/* Conditional Fields based on watched Type */}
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
              <Text style={styles.buttonText}>Create Resource</Text>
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
  sectionLabel: {
    fontSize: TYPOGRAPHY.size.xs,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: SPACING.xs,
  },
  fieldGroup: { gap: SPACING.xs },
  fieldGroupLabel: {
    fontSize: TYPOGRAPHY.size.sm,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  typeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: SPACING.xs,
    marginTop: 4,
  },
  typeButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    backgroundColor: COLORS.surfaceAlt,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.sm,
    paddingVertical: SPACING.sm,
  },
  typeButtonSelected: {
    backgroundColor: COLORS.accentDim,
    borderColor: COLORS.accent,
  },
  typeButtonIcon: { fontSize: 14 },
  typeButtonText: {
    fontSize: TYPOGRAPHY.size.xs,
    fontWeight: TYPOGRAPHY.weight.semibold,
    color: COLORS.textSecondary,
  },
  typeButtonTextSelected: { color: COLORS.accent },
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

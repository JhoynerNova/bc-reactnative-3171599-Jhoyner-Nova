// src/screens/CreateScreen.tsx
// Modal screen to create a new building resource and submit to the API.

import React, { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../theme';
import type { RootStackParamList } from '../navigation/types';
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

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState<ResourceType>('unit');

  // Specific domain fields
  const [unitNumber, setUnitNumber] = useState('');
  const [amount, setAmount] = useState('');
  const [location, setLocation] = useState('');

  const { mutate: createItem, isPending } = useCreateItem();

  function handleSubmit(): void {
    if (!name.trim()) return;

    const payload: any = {
      name,
      description,
      type,
    };

    if (type === 'unit') {
      payload.unitNumber = unitNumber;
      payload.floor = 1;
      payload.areaSqm = 75;
      payload.unitStatus = 'disponible';
    } else if (type === 'fee') {
      payload.amount = parseFloat(amount) || 0;
      payload.feeCategory = 'administración';
      payload.billingMonth = '2026-06';
      payload.paymentStatus = 'pendiente';
    } else if (type === 'maintenance') {
      payload.location = location;
      payload.priority = 'alta';
      payload.maintenanceStatus = 'abierta';
      payload.reportedDate = '2026-06-01';
    }

    createItem(payload, {
      onSuccess: () => {
        navigation.goBack();
      },
    });
  }

  const canSubmit = name.trim().length > 0 && !isPending;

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
        <Text style={styles.sectionLabel}>Create New Resource</Text>

        {/* Resource Type Selection */}
        <View style={styles.field}>
          <Text style={styles.fieldLabel}>Resource Type</Text>
          <View style={styles.typeRow}>
            {TYPES.map((t) => {
              const isSelected = type === t.value;
              return (
                <Pressable
                  key={t.value}
                  style={[
                    styles.typeButton,
                    isSelected && styles.typeButtonSelected,
                  ]}
                  onPress={() => setType(t.value)}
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

        {/* Name input */}
        <View style={styles.field}>
          <Text style={styles.fieldLabel}>
            Name <Text style={styles.required}>*</Text>
          </Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="e.g. Apartment 101, Annual Fee, etc."
            placeholderTextColor={COLORS.textMuted}
            returnKeyType="next"
          />
        </View>

        {/* Description input */}
        <View style={styles.field}>
          <Text style={styles.fieldLabel}>Description</Text>
          <TextInput
            style={[styles.input, styles.multiline]}
            value={description}
            onChangeText={setDescription}
            placeholder="Enter description here..."
            placeholderTextColor={COLORS.textMuted}
            multiline
            numberOfLines={3}
            textAlignVertical="top"
          />
        </View>

        {/* Conditional inputs based on selected type */}
        {type === 'unit' && (
          <View style={styles.field}>
            <Text style={styles.fieldLabel}>Unit Number</Text>
            <TextInput
              style={styles.input}
              value={unitNumber}
              onChangeText={setUnitNumber}
              placeholder="e.g. 101"
              placeholderTextColor={COLORS.textMuted}
            />
          </View>
        )}

        {type === 'fee' && (
          <View style={styles.field}>
            <Text style={styles.fieldLabel}>Amount (COP)</Text>
            <TextInput
              style={styles.input}
              value={amount}
              onChangeText={setAmount}
              placeholder="e.g. 350000"
              placeholderTextColor={COLORS.textMuted}
              keyboardType="numeric"
            />
          </View>
        )}

        {type === 'maintenance' && (
          <View style={styles.field}>
            <Text style={styles.fieldLabel}>Location</Text>
            <TextInput
              style={styles.input}
              value={location}
              onChangeText={setLocation}
              placeholder="e.g. Tower A Elevator"
              placeholderTextColor={COLORS.textMuted}
            />
          </View>
        )}

        {/* Submit button */}
        <Pressable
          style={[styles.button, !canSubmit && styles.buttonDisabled]}
          onPress={handleSubmit}
          disabled={!canSubmit}
        >
          {isPending ? (
            <ActivityIndicator size="small" color={COLORS.background} />
          ) : (
            <Text style={styles.buttonText}>Create Resource</Text>
          )}
        </Pressable>

        {/* Cancel button */}
        <Pressable style={styles.cancel} onPress={() => navigation.goBack()}>
          <Text style={styles.cancelText}>Cancel</Text>
        </Pressable>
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
  field: { gap: SPACING.xs },
  fieldLabel: {
    fontSize: TYPOGRAPHY.size.base,
    fontWeight: TYPOGRAPHY.weight.semibold,
    color: COLORS.textPrimary,
  },
  required: { color: COLORS.error },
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
  typeButtonIcon: {
    fontSize: 14,
  },
  typeButtonText: {
    fontSize: TYPOGRAPHY.size.xs,
    fontWeight: TYPOGRAPHY.weight.semibold,
    color: COLORS.textSecondary,
  },
  typeButtonTextSelected: {
    color: COLORS.accent,
  },
  input: {
    backgroundColor: COLORS.surfaceAlt,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.sm,
    padding: SPACING.sm,
    fontSize: TYPOGRAPHY.size.base,
    color: COLORS.textPrimary,
  },
  multiline: { minHeight: 72, paddingTop: SPACING.sm },
  button: {
    backgroundColor: COLORS.accent,
    borderRadius: RADIUS.sm,
    padding: SPACING.base,
    alignItems: 'center',
    marginTop: SPACING.md,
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

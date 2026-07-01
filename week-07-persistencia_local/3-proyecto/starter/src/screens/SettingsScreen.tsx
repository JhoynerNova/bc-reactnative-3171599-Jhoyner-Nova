// src/screens/SettingsScreen.tsx
// Settings Screen showcasing user preferences (stored in MMKV)
// and sensitive credentials (stored in Expo SecureStore).

import React, { useState } from 'react';
import {
  Alert,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import * as SecureStore from 'expo-secure-store';

import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../theme';
import { usePreferences } from '../hooks/usePreferences';

const SENSITIVE_KEY = 'admin_session_token';
const MOCK_SENSITIVE = 'ADMIN_TOKEN_98273';

export function SettingsScreen(): React.JSX.Element {
  const {
    sortOrder,
    setSortOrder,
    compactMode,
    setCompactMode,
    itemsPerPage,
    setItemsPerPage,
  } = usePreferences();

  const [isSaved, setIsSaved] = useState(false);
  const [maskedValue, setMaskedValue] = useState<string | null>(null);

  async function handleSaveSensitive(): Promise<void> {
    try {
      await SecureStore.setItemAsync(SENSITIVE_KEY, MOCK_SENSITIVE);
      setIsSaved(true);
      Alert.alert('Saved', 'Access token saved securely.');
    } catch (e: any) {
      Alert.alert('Error', 'Failed to save token: ' + e.message);
    }
  }

  async function handleReadSensitive(): Promise<void> {
    try {
      const value = await SecureStore.getItemAsync(SENSITIVE_KEY);
      if (value) {
        const masked = value.slice(0, 3) + '•••' + value.slice(-3);
        setMaskedValue(masked);
      } else {
        Alert.alert('Not Found', 'No access token stored.');
      }
    } catch (e: any) {
      Alert.alert('Error', 'Failed to read token: ' + e.message);
    }
  }

  async function handleDeleteSensitive(): Promise<void> {
    try {
      await SecureStore.deleteItemAsync(SENSITIVE_KEY);
      setIsSaved(false);
      setMaskedValue(null);
      Alert.alert('Deleted', 'Access token removed.');
    } catch (e: any) {
      Alert.alert('Error', 'Failed to delete token: ' + e.message);
    }
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* MMKV Preferences */}
      <Text style={styles.sectionTitle}>App Preferences</Text>
      <Text style={styles.sectionHint}>
        These options persist instantly via MMKV without restarting the app.
      </Text>

      {/* Preference: Compact Mode */}
      <View style={styles.row}>
        <View style={styles.rowInfo}>
          <Text style={styles.rowLabel}>Compact Mode</Text>
          <Text style={styles.rowDesc}>
            Show less information per item in list
          </Text>
        </View>

        <Switch
          value={compactMode}
          onValueChange={(v) => setCompactMode(v)}
          trackColor={{ false: COLORS.border, true: COLORS.accent }}
          thumbColor={COLORS.background}
        />
      </View>

      {/* Preference: Sort Order */}
      <View style={[styles.row, styles.rowColumn]}>
        <Text style={styles.rowLabel}>List Sorting</Text>
        <View style={styles.segmented}>
          {(['asc', 'desc'] as const).map((opt) => (
            <Pressable
              key={opt}
              style={[
                styles.segment,
                sortOrder === opt && styles.segmentActive,
              ]}
              onPress={() => setSortOrder(opt)}
            >
              <Text
                style={[
                  styles.segmentText,
                  sortOrder === opt && styles.segmentTextActive,
                ]}
              >
                {opt === 'asc' ? 'A → Z' : 'Z → A'}
              </Text>
            </Pressable>
          ))}
        </View>
        <Text style={styles.rowDesc}>
          Current value: <Text style={styles.mono}>{sortOrder}</Text>
        </Text>
      </View>

      {/* Preference: Items Per Page */}
      <View style={[styles.row, styles.rowColumn]}>
        <Text style={styles.rowLabel}>Items Per Page</Text>
        <View style={styles.segmented}>
          {([5, 10, 20] as const).map((n) => (
            <Pressable
              key={n}
              style={[
                styles.segment,
                itemsPerPage === n && styles.segmentActive,
              ]}
              onPress={() => setItemsPerPage(n)}
            >
              <Text
                style={[
                  styles.segmentText,
                  itemsPerPage === n && styles.segmentTextActive,
                ]}
              >
                {n}
              </Text>
            </Pressable>
          ))}
        </View>
        <Text style={styles.rowDesc}>
          Current value: <Text style={styles.mono}>{itemsPerPage}</Text>
        </Text>
      </View>

      {/* SecureStore Sensitive Data */}
      <Text style={[styles.sectionTitle, { marginTop: SPACING.xl }]}>
        Security Credentials
      </Text>
      <Text style={styles.sectionHint}>
        Credentials are encrypted securely using Keychain (iOS) / Keystore (Android).
      </Text>

      <Text style={styles.rowDesc}>
        Credential Key: <Text style={styles.mono}>{SENSITIVE_KEY}</Text>
      </Text>

      {maskedValue && (
        <View style={styles.maskedContainer}>
          <Text style={styles.rowLabel}>Stored Token (Masked):</Text>
          <Text style={styles.maskedValue}>{maskedValue}</Text>
        </View>
      )}

      <View style={styles.secureActions}>
        <Pressable style={styles.btnSecure} onPress={handleSaveSensitive}>
          <Text style={styles.btnSecureText}>💾 Save Token</Text>
        </Pressable>
        <Pressable
          style={[styles.btnSecure, styles.btnSecureAlt]}
          onPress={handleReadSensitive}
        >
          <Text style={[styles.btnSecureTextAlt, { color: COLORS.accent }]}>
            🔍 Read Token
          </Text>
        </Pressable>
        <Pressable
          style={[styles.btnSecure, styles.btnDanger]}
          onPress={handleDeleteSensitive}
        >
          <Text style={[styles.btnSecureTextAlt, { color: COLORS.error }]}>
            🗑️ Delete Token
          </Text>
        </Pressable>
      </View>

      {/* Tip box */}
      <View style={styles.infoBox}>
        <Text style={styles.infoText}>
          💡 <Text style={{ fontWeight: '700' }}>Note:</Text> SecureStore is used
          for storing sensitive session JWTs, PINs, or local keys. Do not store
          plain configuration details here.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: SPACING.base, paddingBottom: SPACING.xxl, gap: SPACING.sm },

  sectionTitle: {
    fontSize: TYPOGRAPHY.size.lg,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },
  sectionHint: {
    fontSize: TYPOGRAPHY.size.xs,
    color: COLORS.textMuted,
    fontStyle: 'italic',
    marginBottom: SPACING.sm,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.surfaceAlt,
    borderRadius: RADIUS.sm,
    padding: SPACING.base,
  },
  rowColumn: { flexDirection: 'column', alignItems: 'flex-start', gap: SPACING.sm },
  rowInfo: { flex: 1, marginRight: SPACING.base },
  rowLabel: {
    fontSize: TYPOGRAPHY.size.base,
    fontWeight: TYPOGRAPHY.weight.semibold,
    color: COLORS.textPrimary,
  },
  rowDesc: {
    fontSize: TYPOGRAPHY.size.xs,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  mono: { fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace' },

  segmented: { flexDirection: 'row', gap: SPACING.xs },
  segment: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.sm,
    paddingHorizontal: SPACING.base,
    paddingVertical: SPACING.xs,
  },
  segmentActive: { backgroundColor: COLORS.accent, borderColor: COLORS.accent },
  segmentText: {
    fontSize: TYPOGRAPHY.size.sm,
    color: COLORS.textPrimary,
  },
  segmentTextActive: { color: COLORS.background, fontWeight: '700' },

  maskedContainer: {
    backgroundColor: COLORS.surfaceAlt,
    borderRadius: RADIUS.sm,
    padding: SPACING.base,
    gap: SPACING.xs,
  },
  maskedValue: {
    fontSize: TYPOGRAPHY.size.base,
    fontWeight: '700',
    color: COLORS.accent,
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
  },

  secureActions: { flexDirection: 'row', gap: SPACING.sm },
  btnSecure: {
    flex: 1,
    backgroundColor: COLORS.accent,
    borderRadius: RADIUS.sm,
    padding: SPACING.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnSecureAlt: {
    backgroundColor: COLORS.surfaceAlt,
    borderWidth: 1,
    borderColor: COLORS.accent,
  },
  btnDanger: {
    backgroundColor: COLORS.surfaceAlt,
    borderWidth: 1,
    borderColor: COLORS.error,
  },
  btnSecureText: {
    fontSize: TYPOGRAPHY.size.sm,
    fontWeight: '700',
    color: COLORS.background,
  },
  btnSecureTextAlt: {
    fontSize: TYPOGRAPHY.size.sm,
    fontWeight: '700',
  },

  infoBox: {
    backgroundColor: COLORS.surfaceAlt,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.accent,
    borderRadius: RADIUS.sm,
    padding: SPACING.base,
    marginTop: SPACING.md,
  },
  infoText: {
    fontSize: TYPOGRAPHY.size.xs,
    color: COLORS.textSecondary,
  },
});

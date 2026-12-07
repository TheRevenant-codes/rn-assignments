import React from 'react';
import { View, Text, StyleSheet, Platform, ViewStyle } from 'react-native';

interface PlatformCardProps {
  title: string;
  description: string;
  level?: 'sm' | 'md' | 'lg';
}

const SHADOW_PRESETS: Record<
  NonNullable<PlatformCardProps['level']>,
  ViewStyle
> = {
  sm: Platform.select({
    ios: {
      shadowColor: '#0F172A',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.08,
      shadowRadius: 4,
    },
    android: {
      elevation: 2,
      shadowColor: '#0F172A',
    },
    default: {},
  }) ?? {},
  md: Platform.select({
    ios: {
      shadowColor: '#0F172A',
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.14,
      shadowRadius: 10,
    },
    android: {
      elevation: 6,
      shadowColor: '#0F172A',
    },
    default: {},
  }) ?? {},
  lg: Platform.select({
    ios: {
      shadowColor: '#0F172A',
      shadowOffset: { width: 0, height: 12 },
      shadowOpacity: 0.22,
      shadowRadius: 18,
    },
    android: {
      elevation: 12,
      shadowColor: '#0F172A',
    },
    default: {},
  }) ?? {},
};

export function PlatformCard({
  title,
  description,
  level = 'md',
}: PlatformCardProps) {
  return (
    <View style={[styles.card, SHADOW_PRESETS[level]]}>
      <Text style={styles.platformBadge}>
        Platform: {Platform.OS.toUpperCase()} ({level})
      </Text>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginVertical: 8,
    borderWidth: Platform.OS === 'android' ? 0.5 : 0,
    borderColor: '#E2E8F0',
  },
  platformBadge: {
    fontSize: 11,
    fontWeight: '700',
    color: '#2563EB',
    marginBottom: 6,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    color: '#475569',
    lineHeight: 20,
  },
});
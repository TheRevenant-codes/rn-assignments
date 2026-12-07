import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { theme } from './theme';

interface StatusBadgeProps {
  text: string;
  tone?: 'success' | 'warning';
}

export function StatusBadge({ text, tone = 'success' }: StatusBadgeProps) {
  const isWarning = tone === 'warning';

  return (
    <View
      style={[
        styles.badge,
        {
          backgroundColor: isWarning
            ? theme.colors.warningBg
            : theme.colors.successBg,
        },
      ]}
    >
      <Text
        style={[
          styles.text,
          {
            color: isWarning
              ? theme.colors.warningText
              : theme.colors.successText,
          },
        ]}
      >
        {text}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.radii.pill,
  },
  text: {
    ...theme.typography.badge,
  },
});
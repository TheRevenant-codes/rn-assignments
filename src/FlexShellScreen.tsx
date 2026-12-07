import React from 'react';
import {
  SafeAreaView,
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
} from 'react-native';

export default function FlexShellScreen() {
  const sections = Array.from({ length: 12 }, (_, idx) => idx + 1);

  return (
    <SafeAreaView style={styles.screen}>
      {/* Fixed Top Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Midsemester Layout</Text>
        <Text style={styles.headerSubtitle}>Flexbox Shell</Text>
      </View>

      {/* Scrollable Middle Body */}
      <View style={styles.bodyWrapper}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator
        >
          {sections.map((num) => (
            <View key={num} style={styles.card}>
              <Text style={styles.cardTitle}>Module Block {num}</Text>
              <Text style={styles.cardBody}>
                Scrollable content area occupying remaining vertical flex space.
              </Text>
            </View>
          ))}
        </ScrollView>
      </View>

      {/* Fixed Bottom Footer */}
      <View style={styles.footer}>
        <Pressable style={styles.primaryAction} onPress={() => {}}>
          <Text style={styles.primaryActionText}>Continue</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    flexDirection: 'column',
    backgroundColor: '#F1F5F9',
  },
  header: {
    flexShrink: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: '#1E293B',
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
  headerSubtitle: {
    color: '#94A3B8',
    fontSize: 13,
    fontWeight: '500',
  },
  bodyWrapper: {
    flex: 1,
    minHeight: 0,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    gap: 12,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 4,
  },
  cardBody: {
    fontSize: 13,
    color: '#475569',
    lineHeight: 18,
  },
  footer: {
    flexShrink: 0,
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderColor: '#E2E8F0',
  },
  primaryAction: {
    backgroundColor: '#2563EB',
    paddingVertical: 13,
    borderRadius: 10,
    alignItems: 'center',
  },
  primaryActionText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});
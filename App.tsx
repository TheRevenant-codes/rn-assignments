import { useState } from 'react';
import { StatusBar as ExpoStatusBar } from 'expo-status-bar';
import {
  Platform,
  Pressable,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import ListPerfScreen from './src/ListPerfScreen';
import FlexShellScreen from './src/FlexShellScreen';
import { PlatformCard } from './src/PlatformCard';
import { theme } from './src/theme';
import { InfoCard } from './src/InfoCard';
import { StatusBadge } from './src/StatusBadge';
import { PrimaryButton } from './src/PrimaryButton';

type Tab = 'a1' | 'a2' | 'a3' | 'a4';

export default function App() {
  const [tab, setTab] = useState<Tab>('a1');

  return (
    <SafeAreaView style={styles.root}>
      <View style={styles.nav}>
        {(['a1', 'a2', 'a3', 'a4'] as Tab[]).map((key, idx) => (
          <Pressable
            key={key}
            style={[styles.navBtn, tab === key && styles.navBtnActive]}
            onPress={() => setTab(key)}
          >
            <Text style={styles.navText}>Assign {idx + 1}</Text>
          </Pressable>
        ))}
      </View>

      {tab === 'a1' && <ListPerfScreen />}
      {tab === 'a2' && <FlexShellScreen />}
      {tab === 'a3' && (
        <View style={styles.pad}>
          <PlatformCard level="sm" title="Small Card" description="iOS vs Android shadow." />
          <PlatformCard level="md" title="Medium Card" description="Mid elevation." />
          <PlatformCard level="lg" title="Large Card" description="High elevation." />
        </View>
      )}
      {tab === 'a4' && (
        <View style={styles.pad}>
          <StatusBadge text="Tokens Active" tone="success" />
          <InfoCard heading="Token Card" body="Styled via theme.ts." />
          <PrimaryButton label="Submit" onPress={() => {}} />
        </View>
      )}

      <ExpoStatusBar style="light" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  nav: {
    flexDirection: 'row',
    gap: 6,
    paddingHorizontal: 8,
    paddingBottom: 10,
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight ?? 24) + 8 : 8,
    backgroundColor: '#0F172A',
  },
  navBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 6,
    backgroundColor: '#334155',
    alignItems: 'center',
  },
  navBtnActive: { backgroundColor: '#2563EB' },
  navText: { color: '#FFFFFF', fontSize: 12, fontWeight: '700' },
  pad: {
    flex: 1,
    backgroundColor: theme.colors.background,
    padding: 16,
    gap: 12,
    justifyContent: 'center',
  },
});

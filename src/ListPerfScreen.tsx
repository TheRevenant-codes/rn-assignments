import React, { useState, useCallback } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  ScrollView,
  FlatList,
  Pressable,
  StyleSheet,
  ListRenderItemInfo,
} from 'react-native';

interface RowItem {
  id: string;
  title: string;
  subtitle: string;
}

const DATA: RowItem[] = Array.from({ length: 1000 }, (_, i) => ({
  id: String(i + 1),
  title: `Record #${i + 1}`,
  subtitle: `Payload metadata for entry ${i + 1} — systems & mobile lab`,
}));

const ROW_HEIGHT = 64;

const RowCard = React.memo(({ item }: { item: RowItem }) => (
  <View style={styles.row}>
    <Text style={styles.rowTitle}>{item.title}</Text>
    <Text style={styles.rowSubtitle}>{item.subtitle}</Text>
  </View>
));

export default function ListPerfScreen() {
  const [mode, setMode] = useState<'flatlist' | 'scrollview'>('flatlist');

  const renderItem = useCallback(
    ({ item }: ListRenderItemInfo<RowItem>) => <RowCard item={item} />,
    []
  );

  const keyExtractor = useCallback((item: RowItem) => item.id, []);

  const getItemLayout = useCallback(
    (_: ArrayLike<RowItem> | null | undefined, index: number) => ({
      length: ROW_HEIGHT,
      offset: ROW_HEIGHT * index,
      index,
    }),
    []
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.toolbar}>
        <Pressable
          style={[styles.btn, mode === 'flatlist' && styles.btnActive]}
          onPress={() => setMode('flatlist')}
        >
          <Text style={styles.btnText}>FlatList (1,000)</Text>
        </Pressable>
        <Pressable
          style={[styles.btn, mode === 'scrollview' && styles.btnActive]}
          onPress={() => setMode('scrollview')}
        >
          <Text style={styles.btnText}>ScrollView (1,000)</Text>
        </Pressable>
      </View>

      {mode === 'flatlist' ? (
        <FlatList
          data={DATA}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          getItemLayout={getItemLayout}
          initialNumToRender={15}
          maxToRenderPerBatch={20}
          windowSize={7}
          removeClippedSubviews
        />
      ) : (
        <ScrollView>
          {DATA.map((item) => (
            <RowCard key={item.id} item={item} />
          ))}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  toolbar: {
    flexDirection: 'row',
    gap: 8,
    padding: 12,
    borderBottomWidth: 1,
    borderColor: '#E2E8F0',
    backgroundColor: '#FFFFFF',
  },
  btn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: '#E2E8F0',
    alignItems: 'center',
  },
  btnActive: { backgroundColor: '#0F172A' },
  btnText: { color: '#FFFFFF', fontWeight: '600' },
  row: {
    height: ROW_HEIGHT,
    justifyContent: 'center',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderColor: '#F1F5F9',
    backgroundColor: '#FFFFFF',
  },
  rowTitle: { fontSize: 15, fontWeight: '600', color: '#0F172A' },
  rowSubtitle: { fontSize: 12, color: '#64748B', marginTop: 2 },
});
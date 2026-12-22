import React, { useMemo, useState } from 'react';
import { View, Text, TextInput, ScrollView, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Screen from '../components/Screen';
import Chip from '../components/Chip';
import EmptyState from '../components/EmptyState';
import { articles, ARTICLE_CATEGORIES } from '../data/articles';
import { colors, radius, shadow } from '../theme';

const haystack = (a) => [a.title, a.short, a.keywords, a.category, a.audience, ...(a.summary || [])].join(' ').toLowerCase();

export default function ArticlesScreen({ navigation }) {
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('Semua');
  const index = useMemo(() => articles.map((a) => ({ a, h: haystack(a) })), []);

  const list = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    return index
      .filter(({ a, h }) => (cat === 'Semua' || a.category === cat) && words.every((w) => h.includes(w)))
      .map(({ a }) => a);
  }, [q, cat, index]);

  return (
    <Screen maxWidth={820}>
      <Text style={styles.title}>Artikel kesehatan</Text>
      <Text style={styles.sub}>Bacaan singkat dan mudah dipahami semua usia, lengkap dengan sumber resmi.</Text>

      <View style={styles.search}>
        <Ionicons name="search-outline" size={18} color={colors.muted} />
        <TextInput
          value={q} onChangeText={setQ} placeholder="Cari: air, gula, lansia, tempe..." placeholderTextColor="#A5ADA6"
          style={[styles.input, { outlineStyle: 'none' }]} accessibilityLabel="Cari artikel"
        />
        {q ? <Ionicons name="close-circle" size={18} color={colors.muted} onPress={() => setQ('')} /> : null}
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginVertical: 14 }}>
        {['Semua', ...ARTICLE_CATEGORIES].map((c) => <Chip key={c} label={c} active={cat === c} onPress={() => setCat(c)} />)}
      </ScrollView>

      <Text style={{ color: colors.muted, marginBottom: 10 }}>{list.length} artikel</Text>

      {list.length ? list.map((a) => (
        <Pressable key={a.id} style={[styles.card, shadow]} onPress={() => navigation.navigate('ArticleDetail', { id: a.id })}>
          <View style={styles.emojiBox}><Text style={{ fontSize: 34 }}>{a.emoji}</Text></View>
          <View style={{ flex: 1, marginLeft: 14 }}>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 6 }}>
              <Text style={styles.tag}>{a.category}</Text>
              <Text style={[styles.tag, { backgroundColor: '#FDF0DD', color: '#B25E12' }]}>{a.audience}</Text>
            </View>
            <Text style={styles.cardTitle}>{a.title}</Text>
            <Text style={styles.cardShort} numberOfLines={2}>{a.short}</Text>
            <Text style={styles.meta}>{a.meta}</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color={colors.muted} />
        </Pressable>
      )) : (
        <EmptyState emoji="📰" title="Artikel tidak ditemukan" message="Coba kata kunci lain atau pilih kategori Semua." actionTitle="Reset" onAction={() => { setQ(''); setCat('Semua'); }} />
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 30, fontWeight: '800', color: colors.text, marginTop: 14 },
  sub: { color: colors.muted, marginTop: 4, marginBottom: 14, lineHeight: 20 },
  search: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: radius.pill, borderWidth: 1.5, borderColor: colors.border, height: 48, paddingHorizontal: 16 },
  input: { flex: 1, marginLeft: 10, fontSize: 15, color: colors.text, height: '100%' },
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: radius.lg, padding: 14, marginBottom: 12 },
  emojiBox: { width: 64, height: 64, borderRadius: 18, backgroundColor: colors.sageLight, alignItems: 'center', justifyContent: 'center' },
  tag: { fontSize: 11, fontWeight: '700', color: colors.primary, backgroundColor: colors.chip, paddingHorizontal: 8, paddingVertical: 3, borderRadius: radius.pill, overflow: 'hidden' },
  cardTitle: { fontSize: 15, fontWeight: '800', color: colors.text, lineHeight: 21 },
  cardShort: { fontSize: 13, color: colors.muted, marginTop: 4, lineHeight: 18 },
  meta: { fontSize: 12, color: colors.olive, marginTop: 6, fontWeight: '600' },
});

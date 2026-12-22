import React, { useEffect, useMemo, useState } from 'react';
import { View, Text, TextInput, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Screen from '../components/Screen';
import Chip from '../components/Chip';
import RecipeCard from '../components/RecipeCard';
import EmptyState from '../components/EmptyState';
import useResponsive from '../hooks/useResponsive';
import { recipes, CATEGORIES, CUISINES, REGIONS } from '../data/recipes';
import { colors, radius } from '../theme';

const CUISINE_EMOJI = { Semua: '🍽️', Nusantara: '🇮🇩', Dunia: '🌍' };

export default function RecipesScreen({ navigation, route }) {
  const { columns, contentWidth, cardWidth } = useResponsive();
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('All');
  const [cuisine, setCuisine] = useState('Semua');
  const [region, setRegion] = useState('Semua daerah');

  // `ts` membuat filter dari Home tetap bekerja walau parameter yang sama dikirim dua kali
  useEffect(() => { if (route.params?.category) setCat(route.params.category); }, [route.params?.category, route.params?.ts]);
  useEffect(() => {
    if (route.params?.cuisine) { setCuisine(route.params.cuisine); setRegion(route.params.region || 'Semua daerah'); }
  }, [route.params?.cuisine, route.params?.region, route.params?.ts]);

  const regions = REGIONS[cuisine] || null;
  const changeCuisine = (c) => { setCuisine(c); setRegion('Semua daerah'); };

  const list = useMemo(() => {
    const needle = q.toLowerCase().trim();
    return recipes.filter((r) => {
      if (cat !== 'All' && r.category !== cat) return false;
      if (cuisine !== 'Semua' && r.cuisine !== cuisine) return false;
      if (region !== 'Semua daerah' && r.region !== region) return false;
      if (!needle) return true;
      const hay = [r.title, r.tags.join(' '), r.origin || '', r.region || '', r.ingredients.map((i) => i.name).join(' ')].join(' ').toLowerCase();
      return needle.split(/\s+/).every((w) => hay.includes(w));
    });
  }, [q, cat, cuisine, region]);

  const reset = () => { setQ(''); setCat('All'); setCuisine('Semua'); setRegion('Semua daerah'); };

  return (
    <Screen>
      <Text style={styles.title}>Recipes</Text>
      <View style={styles.search}>
        <Ionicons name="search-outline" size={18} color={colors.muted} />
        <TextInput value={q} onChangeText={setQ} placeholder="Cari resep, bahan, atau daerah (mis. pepes, Bali)" placeholderTextColor="#A5ADA6" style={[styles.input, { outlineStyle: 'none' }]} />
        {q ? <Ionicons name="close-circle" size={18} color={colors.muted} onPress={() => setQ('')} /> : null}
      </View>

      <Text style={styles.label}>Asal masakan</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {CUISINES.map((c) => <Chip key={c} label={c === 'Dunia' ? 'Mancanegara' : c} emoji={CUISINE_EMOJI[c]} active={cuisine === c} onPress={() => changeCuisine(c)} />)}
      </ScrollView>
      {regions ? (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 10 }}>
          <Chip label="Semua daerah" active={region === 'Semua daerah'} onPress={() => setRegion('Semua daerah')} />
          {regions.map((r) => <Chip key={r} label={r} emoji="📍" active={region === r} onPress={() => setRegion(r)} />)}
        </ScrollView>
      ) : null}

      <Text style={styles.label}>Jenis hidangan</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 14 }}>
        <Chip label="All" active={cat === 'All'} onPress={() => setCat('All')} />
        {CATEGORIES.map((c) => <Chip key={c.key} label={c.key} emoji={c.emoji} active={cat === c.key} onPress={() => setCat(c.key)} />)}
      </ScrollView>

      <Text style={{ color: colors.muted, marginBottom: 10 }}>{list.length} resep ditemukan</Text>
      {list.length ? (
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
          {list.map((r) => (
            <RecipeCard key={r.id} recipe={r} width={cardWidth(columns, 12, contentWidth)} onPress={() => navigation.navigate('RecipeDetail', { id: r.id })} />
          ))}
        </View>
      ) : (
        <EmptyState emoji="🔍" title="Resep tidak ditemukan" message="Coba kata kunci lain atau ganti filter." actionTitle="Reset filter" onAction={reset} />
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 30, fontWeight: '800', color: colors.text, marginTop: 14, marginBottom: 12 },
  label: { fontSize: 12, fontWeight: '800', color: colors.muted, marginTop: 16, marginBottom: 8, textTransform: 'uppercase', letterSpacing: 0.5 },
  search: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: radius.pill, borderWidth: 1.5, borderColor: colors.border, height: 48, paddingHorizontal: 16 },
  input: { flex: 1, marginLeft: 10, fontSize: 15, color: colors.text, height: '100%' },
});

import React, { useMemo, useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Screen from '../components/Screen';
import ScreenHeader from '../components/ScreenHeader';
import RecipeCard from '../components/RecipeCard';
import SectionHeader from '../components/SectionHeader';
import EmptyState from '../components/EmptyState';
import { useApp } from '../context/AppContext';
import useResponsive from '../hooks/useResponsive';
import { recipes } from '../data/recipes';
import { colors, radius } from '../theme';

const EMOJIS = ['🥫', '🥚', '🥛', '🍞', '🧅', '🧄', '🥕', '🍚'];

export default function PantryScreen({ navigation }) {
  const { pantry, addPantry, removePantry } = useApp();
  const { cardWidth } = useResponsive();
  const [name, setName] = useState('');
  const [emoji, setEmoji] = useState(EMOJIS[0]);

  const matches = useMemo(() => {
    const have = pantry.map((p) => p.name.toLowerCase());
    return recipes
      .map((r) => ({ r, hit: r.ingredients.filter((i) => have.some((h) => i.name.toLowerCase().includes(h))).length }))
      .filter((m) => m.hit > 0)
      .sort((a, b) => b.hit - a.hit)
      .slice(0, 4);
  }, [pantry]);

  const add = () => { if (!name.trim()) return; addPantry(name, emoji); setName(''); };
  const w = cardWidth(3, 10, Math.min(760, 900) - 32);

  return (
    <Screen maxWidth={760}>
      <ScreenHeader title="My pantry" onBack={() => navigation.goBack()} />
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
        {EMOJIS.map((e) => (
          <Pressable key={e} onPress={() => setEmoji(e)} style={[styles.emoji, emoji === e && { borderColor: colors.primary, backgroundColor: colors.sageLight }]}>
            <Text style={{ fontSize: 20 }}>{e}</Text>
          </Pressable>
        ))}
      </View>
      <View style={{ flexDirection: 'row', gap: 8 }}>
        <TextInput value={name} onChangeText={setName} onSubmitEditing={add} placeholder="Tambah bahan dapur…" placeholderTextColor="#A5ADA6" style={[styles.input, { outlineStyle: 'none' }]} />
        <Pressable onPress={add} style={styles.addBtn}><Ionicons name="add" size={26} color="#fff" /></Pressable>
      </View>

      <SectionHeader title={`Stok bahan (${pantry.length})`} />
      {pantry.length ? (
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
          {pantry.map((p) => (
            <View key={p.id} style={[styles.item, { width: w }]}>
              <Pressable onPress={() => removePantry(p.id)} style={styles.remove} hitSlop={6}><Ionicons name="close" size={14} color={colors.muted} /></Pressable>
              <Text style={{ fontSize: 32 }}>{p.emoji}</Text>
              <Text style={{ fontWeight: '700', color: colors.text, marginTop: 4 }} numberOfLines={1}>{p.name}</Text>
              <Text style={{ fontSize: 12, color: colors.muted }}>{p.qty}</Text>
            </View>
          ))}
        </View>
      ) : (
        <EmptyState emoji="🧺" title="Pantry kosong" message="Tambahkan bahan yang kamu punya untuk melihat resep yang cocok." />
      )}

      {matches.length ? (
        <>
          <SectionHeader title="Bisa dimasak dari pantry-mu" />
          {matches.map(({ r, hit }) => (
            <View key={r.id}>
              <RecipeCard recipe={r} variant="row" onPress={() => navigation.navigate('RecipeDetail', { id: r.id })} />
              <Text style={{ marginTop: -6, marginBottom: 12, marginLeft: 8, fontSize: 12, color: colors.olive, fontWeight: '600' }}>{hit}/{r.ingredients.length} bahan sudah ada</Text>
            </View>
          ))}
        </>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  emoji: { width: 42, height: 42, borderRadius: 21, borderWidth: 1.5, borderColor: colors.border, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  input: { flex: 1, height: 48, borderRadius: radius.md, borderWidth: 1.5, borderColor: colors.border, backgroundColor: '#fff', paddingHorizontal: 14, fontSize: 15, color: colors.text },
  addBtn: { width: 48, height: 48, borderRadius: 24, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  item: { backgroundColor: '#fff', borderRadius: radius.lg, padding: 14, alignItems: 'center', borderWidth: 1, borderColor: colors.border },
  remove: { position: 'absolute', top: 6, right: 6, width: 22, height: 22, borderRadius: 11, backgroundColor: '#F2F2EE', alignItems: 'center', justifyContent: 'center' },
});

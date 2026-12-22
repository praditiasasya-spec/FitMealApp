import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Screen from '../components/Screen';
import RecipeImage from '../components/RecipeImage';
import StatPill from '../components/StatPill';
import QtyStepper from '../components/QtyStepper';
import AppButton from '../components/AppButton';
import { useApp } from '../context/AppContext';
import { byId } from '../data/recipes';
import { fmtQty, stepFor } from '../utils/format';
import { notify } from '../utils/dialog';
import { colors, radius } from '../theme';

export default function RecipeDetailScreen({ navigation, route }) {
  const recipe = byId(route.params.id);
  const insets = useSafeAreaInsets();
  const { saved, toggleSaved, addIngredients } = useApp();
  const [servings, setServings] = useState(recipe.baseServings);
  const [custom, setCustom] = useState({}); // jumlah bahan yang diatur manual per baris
  const [more, setMore] = useState(false);
  const isSaved = saved.includes(recipe.id);

  const scaled = (ing) => ing.qty * (servings / recipe.baseServings);
  const qtyOf = (ing) => (custom[ing.id] !== undefined ? custom[ing.id] : scaled(ing));
  const change = (ing, dir) => {
    const cur = qtyOf(ing);
    const next = Math.max(0, cur + dir * stepFor(ing.qty));
    setCustom((c) => ({ ...c, [ing.id]: next }));
  };
  const changeServings = (d) => { setServings((s) => Math.min(12, Math.max(1, s + d))); setCustom({}); };

  const addToCart = () => {
    const n = addIngredients(recipe.ingredients.map((i) => ({ name: i.name, qty: `${fmtQty(qtyOf(i))} ${i.unit}` })));
    notify('Shopping list', n ? `${n} bahan ditambahkan ke daftar belanja.` : 'Semua bahan sudah ada di daftar belanja.');
  };

  return (
    <Screen edges={[]} padded={false} maxWidth={760} bg={colors.bg}>
      <View>
        <RecipeImage recipe={recipe} style={{ width: '100%', height: 340 }} />
        <View style={[styles.topBar, { top: insets.top + 10 }]}>
          <Pressable style={styles.circle} onPress={() => navigation.goBack()}><Ionicons name="arrow-back" size={20} color={colors.text} /></Pressable>
          <Pressable style={styles.circle} onPress={() => toggleSaved(recipe.id)}>
            <Ionicons name={isSaved ? 'heart' : 'heart-outline'} size={20} color={isSaved ? '#E0475B' : colors.text} />
          </Pressable>
        </View>
        <View style={styles.ratingBadge}><Ionicons name="star-outline" size={16} color={colors.text} /><Text style={{ fontWeight: '800', marginLeft: 4 }}>{recipe.rating}</Text></View>
      </View>

      <View style={styles.sheet}>
        <Text style={styles.title}>{recipe.title}</Text>
        {recipe.origin ? <Text style={styles.origin}>📍 {recipe.origin}{recipe.cuisine === 'Nusantara' ? ' · Khas Nusantara' : recipe.cuisine === 'Dunia' ? ' · Menu mancanegara' : ''}</Text> : null}
        <Text style={styles.desc} numberOfLines={more ? undefined : 3}>{recipe.desc}</Text>
        <Pressable onPress={() => setMore((m) => !m)}><Text style={{ color: colors.accent, fontWeight: '700', marginTop: 4 }}>{more ? 'less' : 'more'}</Text></Pressable>

        <View style={{ marginTop: 16 }}>
          <StatPill items={[{ value: recipe.time, label: 'Minutes' }, { value: recipe.ingredients.length, label: 'Ingredients' }, { value: recipe.kcal, label: 'Calories' }]} />
        </View>
        <View style={styles.metaRow}>
          <Text style={styles.metaChip}>Level · {recipe.difficulty}</Text>
          {recipe.hydrating ? <Text style={styles.metaChip}>💧 Hydrating</Text> : null}
          <Text style={styles.metaChip}>P {recipe.protein}g</Text>
          <Text style={styles.metaChip}>F {recipe.fat}g</Text>
          <Text style={styles.metaChip}>C {recipe.carbs}g</Text>
        </View>
        <Text style={styles.estimate}>Angka gizi adalah perkiraan per porsi dan dapat berbeda sesuai bahan dan takaran.</Text>

        <Text style={styles.section}>Servings</Text>
        <QtyStepper wide label={`${servings} ${servings > 1 ? 'people' : 'person'}`} onMinus={() => changeServings(-1)} onPlus={() => changeServings(1)} />

        <Text style={styles.section}>Ingredients</Text>
        {recipe.ingredients.map((ing) => (
          <View key={ing.id} style={styles.ingRow}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.ingName}>{ing.name}</Text>
            <QtyStepper small label={`${fmtQty(qtyOf(ing))} ${ing.unit}`} onMinus={() => change(ing, -1)} onPlus={() => change(ing, 1)} />
          </View>
        ))}
        <AppButton title="Add to shopping list" icon="cart-outline" variant="outline" onPress={addToCart} style={{ marginTop: 14 }} />
        <AppButton title="Where to buy nearby" icon="location-outline" variant="soft" onPress={() => navigation.navigate('MainTabs', { screen: 'Map', params: { recipeId: recipe.id } })} style={{ marginTop: 10 }} />

        {recipe.tip ? (
          <View style={styles.tip}>
            <Ionicons name="bulb-outline" size={22} color="#4E7B4B" />
            <Text style={styles.tipText}>{recipe.tip}</Text>
          </View>
        ) : null}

        <Text style={styles.section}>Instructions</Text>
        {recipe.steps.map((s) => (
          <View key={s.id} style={{ flexDirection: 'row', marginBottom: 12 }}>
            <View style={styles.stepNum}><Text style={{ color: '#fff', fontWeight: '800', fontSize: 12 }}>{s.id}</Text></View>
            <Text style={{ flex: 1, color: colors.text, lineHeight: 21 }}><Text style={{ fontWeight: '800' }}>{s.title}: </Text>{s.text}</Text>
          </View>
        ))}

        <View style={{ flexDirection: 'row', gap: 10, marginTop: 10 }}>
          <AppButton title="Show steps" variant="accent" style={{ flex: 2 }} onPress={() => navigation.navigate('CookMode', { id: recipe.id })} />
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  topBar: { position: 'absolute', left: 16, right: 16, flexDirection: 'row', justifyContent: 'space-between' },
  circle: { width: 42, height: 42, borderRadius: 21, backgroundColor: 'rgba(255,255,255,0.92)', alignItems: 'center', justifyContent: 'center' },
  ratingBadge: { position: 'absolute', bottom: 40, alignSelf: 'center', flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.92)', paddingHorizontal: 12, paddingVertical: 6, borderRadius: radius.pill },
  sheet: { backgroundColor: '#F8F8F4', marginTop: -28, borderTopLeftRadius: 30, borderTopRightRadius: 30, padding: 22 },
  title: { fontSize: 26, fontWeight: '800', color: colors.text },
  origin: { marginTop: 4, color: colors.olive, fontWeight: '700', fontSize: 13 },
  estimate: { marginTop: 8, fontSize: 11, color: colors.muted, lineHeight: 16 },
  desc: { marginTop: 8, color: colors.muted, lineHeight: 21, fontSize: 14 },
  metaRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 12 },
  metaChip: { fontSize: 12, fontWeight: '600', color: colors.primary, backgroundColor: colors.chip, paddingHorizontal: 10, paddingVertical: 5, borderRadius: radius.pill, overflow: 'hidden' },
  section: { fontSize: 18, fontWeight: '800', color: colors.text, marginTop: 22, marginBottom: 10 },
  ingRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: colors.border },
  bullet: { color: colors.olive, fontSize: 18, marginRight: 8 },
  ingName: { flex: 1, fontSize: 14, fontWeight: '600', color: colors.text },
  tip: { flexDirection: 'row', backgroundColor: '#E3EFD6', borderRadius: radius.md, padding: 14, marginTop: 18, alignItems: 'center' },
  tipText: { flex: 1, marginLeft: 12, color: '#3F6B3C', lineHeight: 20 },
  stepNum: { width: 24, height: 24, borderRadius: 12, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center', marginRight: 12, marginTop: 1 },
});

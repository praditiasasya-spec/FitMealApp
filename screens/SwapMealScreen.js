import React from 'react';
import { View, Text } from 'react-native';
import Screen from '../components/Screen';
import ScreenHeader from '../components/ScreenHeader';
import RecipeCard from '../components/RecipeCard';
import SectionHeader from '../components/SectionHeader';
import AppButton from '../components/AppButton';
import { useApp } from '../context/AppContext';
import { recipes, byId } from '../data/recipes';
import { colors } from '../theme';

export default function SwapMealScreen({ navigation, route }) {
  const { day, slot } = route.params;
  const { plan, swapMeal } = useApp();
  const current = byId(plan[day][slot]);
  const same = recipes.filter((r) => r.category === slot && r.id !== current.id);
  const others = recipes.filter((r) => r.category !== slot);

  const pick = (id) => { swapMeal(day, slot, id); navigation.goBack(); };
  const random = () => { const pool = same.length ? same : others; pick(pool[Math.floor(Math.random() * pool.length)].id); };

  return (
    <Screen maxWidth={760}>
      <ScreenHeader title={`Swap ${slot}`} onBack={() => navigation.goBack()} />
      <Text style={{ color: colors.muted, marginBottom: 6 }}>Saat ini: <Text style={{ color: colors.text, fontWeight: '700' }}>{current.title}</Text></Text>
      <AppButton title="Surprise me" icon="shuffle" variant="soft" small onPress={random} style={{ alignSelf: 'flex-start', marginTop: 8 }} />
      <SectionHeader title={`Alternatif ${slot}`} />
      {same.length ? same.map((r) => <RecipeCard key={r.id} recipe={r} variant="row" onPress={() => pick(r.id)} />) : <Text style={{ color: colors.muted }}>Tidak ada alternatif di kategori ini.</Text>}
      <SectionHeader title="Pilihan lainnya" />
      {others.map((r) => <RecipeCard key={r.id} recipe={r} variant="row" onPress={() => pick(r.id)} />)}
    </Screen>
  );
}

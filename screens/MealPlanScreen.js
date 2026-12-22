import React, { useMemo, useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Screen from '../components/Screen';
import ScreenHeader, { IconBtn } from '../components/ScreenHeader';
import MealItem from '../components/MealItem';
import AppButton from '../components/AppButton';
import { useApp } from '../context/AppContext';
import useResponsive from '../hooks/useResponsive';
import { SLOTS, byId } from '../data/recipes';
import { colors, radius, shadow } from '../theme';
import { notify } from '../utils/dialog';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const SHORT = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const GOAL = 2000;

const weekStart = (offset) => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7) + offset * 7);
  return d;
};
const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const month = (d) => d.toLocaleString('en-US', { month: 'short' });

export default function MealPlanScreen({ navigation }) {
  const { plan, done, toggleDone, generatePlan, addIngredients } = useApp();
  const { isTablet } = useResponsive();
  const [week, setWeek] = useState(0);
  const [day, setDay] = useState((new Date().getDay() + 6) % 7);

  const start = weekStart(week);
  const end = addDays(start, 6);
  const label = start.getMonth() === end.getMonth()
    ? `${month(start)}, ${start.getDate()}-${end.getDate()}, ${end.getFullYear()}`
    : `${month(start)} ${start.getDate()} - ${month(end)} ${end.getDate()}, ${end.getFullYear()}`;

  const meals = useMemo(() => SLOTS.map((slot) => ({ slot, recipe: byId(plan[day][slot]) })), [plan, day]);
  const totals = meals.reduce((a, m) => ({
    kcal: a.kcal + m.recipe.kcal, protein: a.protein + m.recipe.protein, fat: a.fat + m.recipe.fat, carbs: a.carbs + m.recipe.carbs,
  }), { kcal: 0, protein: 0, fat: 0, carbs: 0 });
  const r1 = (n) => Math.round(n * 10) / 10;
  const pct = Math.min(100, (totals.kcal / GOAL) * 100);

  const addWeekToCart = () => {
    const items = [];
    plan.forEach((d) => SLOTS.forEach((s) => byId(d[s]).ingredients.forEach((i) => items.push({ name: i.name, qty: `${i.qty} ${i.unit}` }))));
    const n = addIngredients(items);
    notify('Shopping list', `${n} bahan ditambahkan dari meal plan minggu ini.`);
  };

  return (
    <Screen maxWidth={900}>
      <ScreenHeader
        title="Meal plan"
        right={<><IconBtn name="sparkles-outline" onPress={generatePlan} /><IconBtn name="cart-outline" onPress={addWeekToCart} /></>}
      />

      <View style={styles.weekRow}>
        <Pressable onPress={() => setWeek((w) => w - 1)} hitSlop={10}><Ionicons name="chevron-back" size={20} color={colors.text} /></Pressable>
        <Text style={styles.weekLabel}>{label}</Text>
        <Pressable onPress={() => setWeek((w) => w + 1)} hitSlop={10}><Ionicons name="chevron-forward" size={20} color={colors.text} /></Pressable>
      </View>

      <View style={styles.days}>
        {SHORT.map((s, i) => {
          const active = i === day;
          return (
            <Pressable key={s} onPress={() => setDay(i)} style={[styles.dayBtn, active && { backgroundColor: colors.primary }]}>
              <Text style={[styles.dayName, active && { color: '#fff' }]}>{s}</Text>
              <Text style={[styles.dayNum, active && { color: '#fff' }]}>{addDays(start, i).getDate()}</Text>
            </Pressable>
          );
        })}
      </View>

      <View style={{ flexDirection: 'row', alignItems: 'center', marginVertical: 14 }}>
        <View style={styles.aiChip}><Ionicons name="sparkles" size={12} color={colors.accent} /><Text style={styles.aiText}> Generated with AI</Text></View>
        <View style={{ flex: 1 }} />
        <AppButton title="Generate plan" icon="refresh" variant="soft" small onPress={generatePlan} />
      </View>

      <View style={[styles.summary, shadow]}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <Text style={{ fontSize: 17, fontWeight: '800', color: colors.text }}>{DAYS[day]}</Text>
          <Text style={{ color: colors.muted, fontSize: 13 }}><Text style={{ fontWeight: '800', color: colors.text, fontSize: 18 }}>{r1(totals.kcal)}</Text> / {GOAL} cal</Text>
        </View>
        <View style={styles.bar}><View style={[styles.barFill, { width: `${pct}%` }]} /></View>
        <View style={{ flexDirection: 'row', justifyContent: 'space-around', marginTop: 12 }}>
          {[['Protein', totals.protein, colors.protein], ['Fat', totals.fat, colors.fat], ['Carbs', totals.carbs, colors.carbs]].map(([n, v, c]) => (
            <View key={n} style={{ alignItems: 'center' }}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <View style={{ width: 9, height: 9, borderRadius: 5, backgroundColor: c, marginRight: 5 }} />
                <Text style={{ fontWeight: '800', color: colors.text }}>{r1(v)}g</Text>
              </View>
              <Text style={{ fontSize: 11, color: colors.muted }}>{n}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={{ marginTop: 16, flexDirection: isTablet ? 'row' : 'column', flexWrap: 'wrap', columnGap: 12 }}>
        {meals.map(({ slot, recipe }) => {
          const key = `${week}:${day}:${slot}`;
          return (
            <View key={slot} style={{ width: isTablet ? '48.8%' : '100%' }}>
              <MealItem
                slot={slot} recipe={recipe} done={!!done[key]}
                onToggle={() => toggleDone(key)}
                onSwap={() => navigation.navigate('SwapMeal', { day, slot })}
                onPress={() => navigation.navigate('RecipeDetail', { id: recipe.id })}
              />
            </View>
          );
        })}
      </View>
      <AppButton title="Swap meals anytime" icon="repeat" variant="outline" onPress={() => navigation.navigate('SwapMeal', { day, slot: 'Dinner' })} style={{ marginTop: 4 }} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  weekRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 22 },
  weekLabel: { fontSize: 15, fontWeight: '600', color: colors.text, minWidth: 150, textAlign: 'center' },
  days: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 16, gap: 6 },
  dayBtn: { flex: 1, alignItems: 'center', paddingVertical: 10, borderRadius: radius.md, backgroundColor: '#F0EFE8' },
  dayName: { fontSize: 11, color: colors.muted, fontWeight: '600' },
  dayNum: { fontSize: 16, fontWeight: '800', color: colors.text, marginTop: 2 },
  aiChip: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FCEBDD', paddingHorizontal: 10, paddingVertical: 6, borderRadius: radius.pill },
  aiText: { fontSize: 12, color: '#C4651B', fontWeight: '600' },
  summary: { backgroundColor: '#fff', borderRadius: radius.lg, padding: 16 },
  bar: { height: 8, borderRadius: 4, backgroundColor: '#ECECE6', marginTop: 10, overflow: 'hidden' },
  barFill: { height: '100%', backgroundColor: colors.success, borderRadius: 4 },
});

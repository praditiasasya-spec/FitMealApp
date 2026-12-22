import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, shadow } from '../theme';

const Macro = ({ color, value, label }) => (
  <View style={styles.macro}>
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
      <View style={[styles.dot, { backgroundColor: color }]} />
      <Text style={styles.macroVal}>{value}</Text>
    </View>
    <Text style={styles.macroLabel}>{label}</Text>
  </View>
);

export default function MealItem({ slot, recipe, done, onToggle, onSwap, onPress }) {
  return (
    <Pressable onPress={onPress} style={[styles.card, shadow, done && styles.done]}>
      <View style={styles.emojiBox}><Text style={{ fontSize: 34 }}>{recipe.emoji}</Text></View>
      <View style={{ flex: 1 }}>
        <Text style={styles.slot}>{slot.toUpperCase()}</Text>
        <Text style={styles.title} numberOfLines={1}>{recipe.title}</Text>
        <View style={{ flexDirection: 'row', marginTop: 6 }}>
          <Macro color={colors.protein} value={recipe.protein} label="protein" />
          <Macro color={colors.fat} value={recipe.fat} label="fat" />
          <Macro color={colors.carbs} value={recipe.carbs} label="carbs" />
        </View>
      </View>
      <View style={{ alignItems: 'flex-end', justifyContent: 'space-between', height: 64 }}>
        <View style={{ flexDirection: 'row' }}>
          <Pressable onPress={onSwap} hitSlop={6} style={styles.swap} accessibilityLabel="Swap meal">
            <Ionicons name="repeat" size={18} color={colors.muted} />
          </Pressable>
          <Pressable onPress={onToggle} hitSlop={6} style={[styles.check, done && { backgroundColor: colors.success, borderColor: colors.success }]}>
            {done ? <Ionicons name="checkmark" size={16} color="#fff" /> : null}
          </Pressable>
        </View>
        <View style={{ alignItems: 'flex-end' }}>
          <Text style={styles.cal}>{recipe.kcal}</Text>
          <Text style={styles.macroLabel}>cal</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: radius.lg, padding: 14, marginBottom: 12, borderWidth: 1.5, borderColor: 'transparent' },
  done: { borderColor: colors.success },
  emojiBox: { width: 56, height: 56, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  slot: { fontSize: 11, letterSpacing: 0.6, color: colors.muted, fontWeight: '600' },
  title: { fontSize: 16, fontWeight: '700', color: colors.text, marginTop: 2 },
  macro: { marginRight: 16 },
  dot: { width: 9, height: 9, borderRadius: 5, marginRight: 5 },
  macroVal: { fontSize: 13, fontWeight: '700', color: colors.text },
  macroLabel: { fontSize: 11, color: colors.muted, marginLeft: 14 },
  swap: { width: 32, height: 32, borderRadius: 16, backgroundColor: '#F2F2EE', alignItems: 'center', justifyContent: 'center', marginRight: 8 },
  check: { width: 32, height: 32, borderRadius: 16, borderWidth: 1.5, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' },
  cal: { fontSize: 20, fontWeight: '800', color: colors.text },
});

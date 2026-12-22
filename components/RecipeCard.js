import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import RecipeImage from './RecipeImage';
import { useApp } from '../context/AppContext';
import { colors, radius, shadow } from '../theme';

function Heart({ id, style, size = 18 }) {
  const { saved, toggleSaved } = useApp();
  const on = saved.includes(id);
  return (
    <Pressable onPress={() => toggleSaved(id)} hitSlop={8} style={[styles.heart, style]}>
      <Ionicons name={on ? 'heart' : 'heart-outline'} size={size} color={on ? '#E0475B' : colors.text} />
    </Pressable>
  );
}

// variant: 'grid' | 'featured' | 'row' | 'hero'
export default function RecipeCard({ recipe, onPress, variant = 'grid', width }) {
  if (variant === 'featured') {
    return (
      <Pressable onPress={onPress} style={[styles.featured, { width: width || 170 }]}>
        <RecipeImage recipe={recipe} style={StyleSheet.absoluteFill} />
        <LinearGradient colors={['transparent', 'rgba(0,0,0,0.7)']} style={styles.fade} />
        <View style={styles.featuredText}>
          <Text style={styles.featuredTitle} numberOfLines={2}>{recipe.title}</Text>
          <Text style={styles.featuredMeta}>{recipe.time} min · {recipe.kcal} kcal</Text>
        </View>
      </Pressable>
    );
  }

  if (variant === 'hero') {
    return (
      <Pressable onPress={onPress} style={[styles.hero, shadow]}>
        <View>
          <RecipeImage recipe={recipe} style={styles.heroImg} />
          <View style={styles.timeBadge}>
            <Ionicons name="time-outline" size={14} color={colors.text} />
            <Text style={styles.timeText}> {recipe.time} min</Text>
          </View>
          <Heart id={recipe.id} style={{ position: 'absolute', top: 12, right: 12 }} />
        </View>
        <View style={{ padding: 14 }}>
          <Text style={styles.heroTitle}>{recipe.title}</Text>
          {recipe.origin ? <Text style={styles.origin} numberOfLines={1}>📍 {recipe.origin}</Text> : null}
          <Text style={styles.muted} numberOfLines={1}>{recipe.desc}</Text>
          <View style={styles.tagRow}>
            {recipe.tags.slice(0, 4).map((t) => (
              <View key={t} style={styles.tag}><Text style={styles.tagText}>{t}</Text></View>
            ))}
          </View>
        </View>
      </Pressable>
    );
  }

  if (variant === 'row') {
    return (
      <Pressable onPress={onPress} style={[styles.row, shadow]}>
        <RecipeImage recipe={recipe} style={styles.rowImg} />
        <View style={{ flex: 1, marginHorizontal: 12 }}>
          <Text style={styles.rowTitle} numberOfLines={2}>{recipe.title}</Text>
          {recipe.origin ? <Text style={styles.origin} numberOfLines={1}>📍 {recipe.origin}</Text> : null}
          <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 6, flexWrap: 'wrap' }}>
            <Ionicons name="time-outline" size={14} color={colors.muted} />
            <Text style={styles.meta}> {recipe.time} min   </Text>
            <Ionicons name="flame-outline" size={14} color={colors.carbs} />
            <Text style={styles.meta}> {recipe.kcal} kcal</Text>
          </View>
          <View style={[styles.tag, { alignSelf: 'flex-start', marginTop: 6 }]}><Text style={styles.tagText}>{recipe.category}</Text></View>
        </View>
        <Heart id={recipe.id} style={{ backgroundColor: 'transparent' }} />
      </Pressable>
    );
  }

  return (
    <Pressable onPress={onPress} style={[styles.grid, shadow, width ? { width } : { flex: 1 }]}>
      <View>
        <RecipeImage recipe={recipe} style={styles.gridImg} />
        <Heart id={recipe.id} size={16} style={{ position: 'absolute', top: 8, right: 8 }} />
        <View style={styles.rating}>
          <Ionicons name="star" size={11} color="#fff" />
          <Text style={{ color: '#fff', fontSize: 11, fontWeight: '700' }}> {recipe.rating}</Text>
        </View>
      </View>
      <View style={{ padding: 10 }}>
        <Text style={styles.gridTitle} numberOfLines={2}>{recipe.title}</Text>
        {recipe.origin ? <Text style={styles.origin} numberOfLines={1}>📍 {recipe.origin}</Text> : null}
        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 6 }}>
          <Ionicons name="time-outline" size={13} color={colors.muted} />
          <Text style={styles.meta}> {recipe.time} min</Text>
          <View style={{ flex: 1 }} />
          <Ionicons name="flame-outline" size={13} color={colors.carbs} />
          <Text style={styles.meta}> {recipe.kcal}{recipe.hydrating ? '  💧' : ''}</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  heart: { width: 34, height: 34, borderRadius: 17, backgroundColor: 'rgba(255,255,255,0.92)', alignItems: 'center', justifyContent: 'center' },
  featured: { height: 200, borderRadius: radius.lg, overflow: 'hidden', marginRight: 12, backgroundColor: colors.sageLight },
  fade: { position: 'absolute', left: 0, right: 0, bottom: 0, height: 100 },
  featuredText: { position: 'absolute', left: 10, right: 10, bottom: 10 },
  featuredTitle: { color: '#fff', fontWeight: '800', fontSize: 15 },
  featuredMeta: { color: '#fff', fontSize: 12, marginTop: 2, opacity: 0.9 },
  hero: { backgroundColor: '#fff', borderRadius: radius.lg, overflow: 'hidden' },
  heroImg: { width: '100%', height: 190 },
  timeBadge: { position: 'absolute', top: 12, left: 12, flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.95)', paddingHorizontal: 10, paddingVertical: 6, borderRadius: radius.pill },
  timeText: { fontSize: 12, fontWeight: '600', color: colors.text },
  heroTitle: { fontSize: 20, fontWeight: '700', color: colors.primaryDark },
  muted: { color: colors.muted, fontSize: 13, marginTop: 4 },
  tagRow: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 10, gap: 8 },
  tag: { backgroundColor: colors.chip, paddingHorizontal: 10, paddingVertical: 5, borderRadius: radius.pill },
  tagText: { fontSize: 11, color: colors.primary, fontWeight: '600' },
  row: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', padding: 10, borderRadius: radius.lg, marginBottom: 12 },
  rowImg: { width: 76, height: 76, borderRadius: 38 },
  rowTitle: { fontSize: 15, fontWeight: '700', color: colors.text },
  meta: { fontSize: 12, color: colors.muted },
  origin: { fontSize: 11, color: colors.olive, fontWeight: '600', marginTop: 2 },
  grid: { backgroundColor: '#fff', borderRadius: radius.lg, overflow: 'hidden', marginBottom: 12 },
  gridImg: { width: '100%', height: 130 },
  gridTitle: { fontSize: 14, fontWeight: '700', color: colors.text, minHeight: 36 },
  rating: { position: 'absolute', left: 8, bottom: 8, flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.55)', paddingHorizontal: 8, paddingVertical: 3, borderRadius: radius.pill },
});

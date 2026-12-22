import React, { useMemo } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import Screen from '../components/Screen';
import Chip from '../components/Chip';
import RecipeCard from '../components/RecipeCard';
import WaterTracker from '../components/WaterTracker';
import SectionHeader from '../components/SectionHeader';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import useResponsive from '../hooks/useResponsive';
import { recipes, MOODS, CATEGORIES, PANTRY_GRID, REGIONS } from '../data/recipes';
import { articles } from '../data/articles';
import { colors, radius } from '../theme';
import { accuracyInfo } from '../utils/geo';
import { initials } from '../utils/format';

export default function HomeScreen({ navigation }) {
  const { user } = useAuth();
  const { mood, setMood, pantry, togglePantryName, location } = useApp();
  const { isTablet, isDesktop, columns, contentWidth, cardWidth } = useResponsive();
  const first = (user?.name || 'Chef').split(' ')[0];

  const picks = useMemo(() => recipes.filter((r) => r.mood.includes(mood)), [mood]);
  const top = picks[0] || recipes[0];
  const more = picks.slice(1, 4);
  const open = (id) => navigation.navigate('RecipeDetail', { id });
  const gridCols = isDesktop ? 8 : isTablet ? 8 : 4;
  const tileW = cardWidth(gridCols, 10);

  return (
    <Screen padded={false}>
      <LinearGradient colors={[colors.primaryDark, colors.olive]} style={styles.header}>
        <View style={styles.topRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.hello}>Hello, {first}!</Text>
            <Text style={styles.sub}>What would you like to make?</Text>
          </View>
          <Pressable style={styles.iconBtn} onPress={() => navigation.navigate('Planner')}>
            <Ionicons name="notifications-outline" size={20} color="#fff" />
            <View style={styles.badge}><Text style={styles.badgeText}>4</Text></View>
          </Pressable>
          <Pressable style={styles.iconBtn} onPress={() => navigation.navigate('Shopping')} accessibilityLabel="Daftar belanja">
            <Ionicons name="cart-outline" size={20} color="#fff" />
          </Pressable>
          <Pressable style={[styles.iconBtn, { backgroundColor: colors.sageLight }]} onPress={() => navigation.navigate('Profile')}>
            <Text style={{ fontWeight: '800', color: colors.primary }}>{initials(user?.name)}</Text>
          </Pressable>
        </View>
        {location ? (
          <Pressable style={styles.locChip} onPress={() => navigation.navigate('Map')} accessibilityLabel="Lihat toko terdekat di peta">
            <Ionicons name="location" size={14} color="#fff" />
            <Text style={styles.locText} numberOfLines={1}>{location.label} · {accuracyInfo(location.accuracy).text}</Text>
            <Ionicons name="chevron-forward" size={14} color="#fff" />
          </Pressable>
        ) : null}
        <Pressable style={styles.search} onPress={() => navigation.navigate('Recipes')}>
          <Ionicons name="search-outline" size={18} color={colors.muted} />
          <Text style={{ color: colors.muted, marginLeft: 10 }}>Cari resep, bahan, atau daerah</Text>
        </Pressable>
      </LinearGradient>

      <View style={{ paddingHorizontal: 16 }}>
        <WaterTracker />
        <SectionHeader title="Today's mood" />
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {MOODS.map((m) => (
            <Chip key={m.key} label={m.label} icon={m.icon} active={mood === m.key} onPress={() => setMood(m.key)} />
          ))}
        </ScrollView>

        <SectionHeader title="Top picks for you" action="See all" onAction={() => navigation.navigate('Recipes')} />
        <View style={isTablet ? { flexDirection: 'row', gap: 14 } : null}>
          <View style={isTablet ? { flex: 1.3 } : null}>
            <RecipeCard recipe={top} variant="hero" onPress={() => open(top.id)} />
          </View>
          {isTablet ? (
            <View style={{ flex: 1 }}>
              {more.map((r) => <RecipeCard key={r.id} recipe={r} variant="row" onPress={() => open(r.id)} />)}
            </View>
          ) : null}
        </View>

        <SectionHeader title="Categories" />
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {CATEGORIES.map((c) => (
            <Pressable key={c.key} style={{ alignItems: 'center', marginRight: 20 }} onPress={() => navigation.navigate('Recipes', { category: c.key })}>
              <View style={styles.catCircle}><Text style={{ fontSize: 30 }}>{c.emoji}</Text></View>
              <Text style={{ marginTop: 6, fontSize: 13, fontWeight: '600', color: colors.text }}>{c.key}</Text>
            </Pressable>
          ))}
        </ScrollView>

        <SectionHeader title="Menu sehat Nusantara 🇮🇩" action="Lihat semua" onAction={() => navigation.navigate('Recipes', { cuisine: 'Nusantara', ts: Date.now() })} />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 12 }}>
          {REGIONS.Nusantara.filter((r) => r !== 'Seluruh Nusantara').map((r) => (
            <Chip key={r} label={r} emoji="📍" onPress={() => navigation.navigate('Recipes', { cuisine: 'Nusantara', region: r, ts: Date.now() })} />
          ))}
        </ScrollView>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {recipes.filter((r) => r.cuisine === 'Nusantara' && r.category !== 'Drinks').slice(0, 10).map((r) => (
            <RecipeCard key={r.id} recipe={r} variant="featured" width={isTablet ? 200 : 170} onPress={() => open(r.id)} />
          ))}
        </ScrollView>

        <SectionHeader title="Menu mancanegara 🌍" action="Lihat semua" onAction={() => navigation.navigate('Recipes', { cuisine: 'Dunia', ts: Date.now() })} />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 12 }}>
          {REGIONS.Dunia.map((r) => (
            <Chip key={r} label={r} emoji="🌐" onPress={() => navigation.navigate('Recipes', { cuisine: 'Dunia', region: r, ts: Date.now() })} />
          ))}
        </ScrollView>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {recipes.filter((r) => r.cuisine === 'Dunia' && r.category !== 'Drinks').slice(0, 10).map((r) => (
            <RecipeCard key={r.id} recipe={r} variant="featured" width={isTablet ? 200 : 170} onPress={() => open(r.id)} />
          ))}
        </ScrollView>

        <SectionHeader title="Featured recipes" action="See All" onAction={() => navigation.navigate('Recipes')} />
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {recipes.slice(0, 8).map((r) => (
            <RecipeCard key={r.id} recipe={r} variant="featured" width={isTablet ? 200 : 170} onPress={() => open(r.id)} />
          ))}
        </ScrollView>

        <SectionHeader title="Healthy salads 🥗" action="See all" onAction={() => navigation.navigate('Recipes', { category: 'Salad' })} />
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {recipes.filter((r) => r.category === 'Salad').map((r) => (
            <RecipeCard key={r.id} recipe={r} variant="featured" width={isTablet ? 200 : 170} onPress={() => open(r.id)} />
          ))}
        </ScrollView>

        <SectionHeader title="Nutritious drinks 🥤" action="See all" onAction={() => navigation.navigate('Recipes', { category: 'Drinks' })} />
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {recipes.filter((r) => r.category === 'Drinks').map((r) => (
            <RecipeCard key={r.id} recipe={r} variant="featured" width={isTablet ? 200 : 170} onPress={() => open(r.id)} />
          ))}
        </ScrollView>

        <SectionHeader title="Artikel kesehatan" action="Lihat semua" onAction={() => navigation.navigate('Articles')} />
        {articles.slice(0, 4).map((a) => (
          <Pressable key={a.id} style={[styles.article, { marginBottom: 10 }]} onPress={() => navigation.navigate('ArticleDetail', { id: a.id })}>
            <Text style={{ fontSize: 38 }}>{a.emoji}</Text>
            <View style={{ flex: 1, marginLeft: 14 }}>
              <Text style={{ fontWeight: '800', color: colors.text, fontSize: 15, lineHeight: 21 }}>{a.title}</Text>
              <Text style={{ color: colors.muted, fontSize: 12, marginTop: 4 }}>{a.meta}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.muted} />
          </Pressable>
        ))}

        <Pressable style={styles.nearby} onPress={() => navigation.navigate('Map')}>
          <View style={styles.nearbyIcon}><Ionicons name="location" size={24} color="#fff" /></View>
          <View style={{ flex: 1, marginLeft: 14 }}>
            <Text style={{ color: '#fff', fontWeight: '800', fontSize: 16 }}>Find ingredients near you</Text>
            <Text style={{ color: 'rgba(255,255,255,0.85)', fontSize: 12, marginTop: 2 }}>Peta toko, pasar, dan supermarket terdekat dari lokasimu</Text>
          </View>
          <Ionicons name="arrow-forward" size={20} color="#fff" />
        </Pressable>

        <SectionHeader title="My ingredients" action="See All" onAction={() => navigation.navigate('Pantry')} />
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
          {PANTRY_GRID.map((p) => {
            const has = pantry.some((x) => x.name.toLowerCase() === p.name.toLowerCase());
            return (
              <Pressable key={p.name} onPress={() => togglePantryName(p.name, p.emoji)} style={[styles.tile, { width: tileW }, has && styles.tileOn]}>
                <Text style={{ fontSize: 28 }}>{p.emoji}</Text>
                <Text style={{ fontSize: 11, fontWeight: '600', marginTop: 4, color: colors.text }}>{p.name}</Text>
                {has ? <Ionicons name="checkmark-circle" size={14} color={colors.success} style={{ position: 'absolute', top: 4, right: 4 }} /> : null}
              </Pressable>
            );
          })}
        </View>

        <SectionHeader title="Recommended" />
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
          {recipes.slice(3, 3 + columns * 2).map((r) => (
            <RecipeCard key={r.id} recipe={r} width={cardWidth(columns, 12, contentWidth)} onPress={() => open(r.id)} />
          ))}
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  article: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: radius.lg, padding: 16, borderWidth: 1, borderColor: colors.border },
  nearby: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.primary, borderRadius: radius.lg, padding: 16, marginTop: 14 },
  nearbyIcon: { width: 46, height: 46, borderRadius: 23, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' },
  header: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 22, borderBottomLeftRadius: 30, borderBottomRightRadius: 30 },
  topRow: { flexDirection: 'row', alignItems: 'center' },
  hello: { fontSize: 28, fontWeight: '800', color: '#fff' },
  sub: { fontSize: 14, color: 'rgba(255,255,255,0.85)', marginTop: 2 },
  iconBtn: { width: 42, height: 42, borderRadius: 21, backgroundColor: 'rgba(255,255,255,0.18)', alignItems: 'center', justifyContent: 'center', marginLeft: 10 },
  badge: { position: 'absolute', top: -2, right: -2, width: 18, height: 18, borderRadius: 9, backgroundColor: colors.accent, alignItems: 'center', justifyContent: 'center' },
  badgeText: { color: '#fff', fontSize: 10, fontWeight: '800' },
  locChip: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', maxWidth: '100%', backgroundColor: 'rgba(255,255,255,0.18)', paddingHorizontal: 12, paddingVertical: 7, borderRadius: radius.pill, marginTop: 14, gap: 6 },
  locText: { color: '#fff', fontSize: 12, fontWeight: '600', flexShrink: 1 },
  search: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F1F3EA', height: 48, borderRadius: radius.pill, paddingHorizontal: 16, marginTop: 18 },
  catCircle: { width: 64, height: 64, borderRadius: 32, backgroundColor: colors.sageLight, alignItems: 'center', justifyContent: 'center' },
  tile: { height: 78, borderRadius: radius.md, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', borderWidth: 1.5, borderColor: colors.border },
  tileOn: { borderColor: colors.sage, backgroundColor: '#F4F8EF' },
});

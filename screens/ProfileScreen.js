import React from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import Screen from '../components/Screen';
import RecipeCard from '../components/RecipeCard';
import SectionHeader from '../components/SectionHeader';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { byId } from '../data/recipes';
import { initials } from '../utils/format';
import { confirmDialog } from '../utils/dialog';
import { colors, radius, shadow } from '../theme';

export default function ProfileScreen({ navigation }) {
  const { user, signOut } = useAuth();
  const { saved, shopping, pantry, location, clearLocation } = useApp();
  const list = saved.map(byId).filter(Boolean);

  const menu = [
    ['create-outline', 'Edit profile', () => navigation.navigate('EditProfile')],
    ['heart-outline', 'Saved recipes', () => navigation.navigate('SavedRecipes')],
    ['basket-outline', 'My pantry', () => navigation.navigate('Pantry')],
    ['cart-outline', 'Shopping list', () => navigation.navigate('Shopping')],
    ['location-outline', location ? `Lokasi: ${location.label}` : 'Atur lokasi', () => navigation.navigate('LocationSetup', { editing: true })],
    ['map-outline', 'Toko terdekat (peta)', () => navigation.navigate('Map')],
    ['newspaper-outline', 'Artikel kesehatan', () => navigation.navigate('Articles')],
    ['water-outline', 'Water & hydration', () => navigation.navigate('ArticleDetail', { id: 'water-hydration' })],
    ['settings-outline', 'Settings', () => navigation.navigate('Settings')],
  ];

  return (
    <Screen padded={false}>
      <LinearGradient colors={[colors.primaryDark, colors.olive]} style={styles.header}>
        <View style={styles.avatar}><Text style={{ fontSize: 28, fontWeight: '800', color: colors.primary }}>{initials(user?.name)}</Text></View>
        <Text style={styles.name}>{user?.name}</Text>
        <Text style={styles.email}>{user?.email}</Text>
        {user?.bio ? <Text style={styles.bio}>{user.bio}</Text> : null}
      </LinearGradient>

      <View style={{ paddingHorizontal: 16 }}>
        <View style={[styles.stats, shadow]}>
          {[[list.length, 'Saved'], [shopping.filter((i) => !i.done).length, 'To buy'], [pantry.length, 'Pantry']].map(([v, l], i) => (
            <View key={l} style={[{ flex: 1, alignItems: 'center' }, i > 0 && { borderLeftWidth: 1, borderLeftColor: colors.border }]}>
              <Text style={{ fontSize: 22, fontWeight: '800', color: colors.olive }}>{v}</Text>
              <Text style={{ fontSize: 12, color: colors.muted }}>{l}</Text>
            </View>
          ))}
        </View>

        <SectionHeader title="Saved recipes" action="See all" onAction={() => navigation.navigate('SavedRecipes')} />
        {list.length ? (
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {list.map((r) => <RecipeCard key={r.id} recipe={r} variant="featured" onPress={() => navigation.navigate('RecipeDetail', { id: r.id })} />)}
          </ScrollView>
        ) : <Text style={{ color: colors.muted }}>Belum ada resep tersimpan.</Text>}

        <View style={[styles.menu, shadow]}>
          {menu.map(([icon, label, onPress], i) => (
            <Pressable key={label} onPress={onPress} style={[styles.item, i > 0 && { borderTopWidth: 1, borderTopColor: colors.border }]}>
              <Ionicons name={icon} size={22} color={colors.primary} />
              <Text style={styles.itemText} numberOfLines={1}>{label}</Text>
              <Ionicons name="chevron-forward" size={18} color={colors.muted} />
            </Pressable>
          ))}
          <Pressable onPress={() => confirmDialog('Keluar', 'Yakin ingin keluar dari akun? Kamu akan diminta mengatur lokasi lagi saat masuk.', async () => { await signOut(); clearLocation(true); }, 'Keluar')} style={[styles.item, { borderTopWidth: 1, borderTopColor: colors.border }]}>
            <Ionicons name="log-out-outline" size={22} color={colors.danger} />
            <Text style={[styles.itemText, { color: colors.danger }]}>Log out</Text>
          </Pressable>
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { alignItems: 'center', paddingTop: 30, paddingBottom: 50, borderBottomLeftRadius: 30, borderBottomRightRadius: 30 },
  avatar: { width: 84, height: 84, borderRadius: 42, backgroundColor: colors.sageLight, alignItems: 'center', justifyContent: 'center', borderWidth: 3, borderColor: 'rgba(255,255,255,0.6)' },
  name: { fontSize: 22, fontWeight: '800', color: '#fff', marginTop: 12 },
  email: { color: 'rgba(255,255,255,0.8)', marginTop: 2 },
  bio: { color: 'rgba(255,255,255,0.9)', marginTop: 8, fontStyle: 'italic' },
  stats: { flexDirection: 'row', backgroundColor: '#fff', borderRadius: radius.lg, paddingVertical: 16, marginTop: -30 },
  menu: { backgroundColor: '#fff', borderRadius: radius.lg, marginTop: 24, overflow: 'hidden' },
  item: { flexDirection: 'row', alignItems: 'center', padding: 16 },
  itemText: { flex: 1, marginLeft: 14, fontSize: 15, fontWeight: '600', color: colors.text },
});

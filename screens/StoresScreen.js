import React, { useEffect, useMemo, useRef, useState } from 'react';
import { View, Text, TextInput, Pressable, ActivityIndicator, Linking, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Screen from '../components/Screen';
import ScreenHeader from '../components/ScreenHeader';
import AppButton from '../components/AppButton';
import Chip from '../components/Chip';
import StoreMap from '../components/StoreMap';
import SectionHeader from '../components/SectionHeader';
import { useApp } from '../context/AppContext';
import useResponsive from '../hooks/useResponsive';
import { byId } from '../data/recipes';
import { getCurrentLocation, reverseGeocode, fetchStores, ACCURACY_MODES } from '../services/locationService';
import { accuracyInfo } from '../utils/geo';
import { ingredientGroup, isPlain, GROUP_LABEL, GROUP_QUERY } from '../utils/ingredients';
import { colors, radius, shadow } from '../theme';

const FILTERS = [
  { key: 'all', label: 'Semua' },
  { key: 'fresh', label: 'Pasar & sayur-buah' },
  { key: 'meat', label: 'Ikan & daging' },
  { key: 'supermarket', label: 'Supermarket' },
  { key: 'convenience', label: 'Minimarket' },
];
const RADII = [1000, 3000, 5000];
const LEVEL_COLOR = { good: colors.success, ok: colors.success, low: colors.accent, bad: colors.danger, manual: colors.primary };

const mapsSearch = (q, loc) => Linking.openURL(`https://www.google.com/maps/search/${encodeURIComponent(q)}/@${loc.lat},${loc.lng},15z`);
const mapsRoute = (s, loc) => Linking.openURL(`https://www.google.com/maps/dir/?api=1&origin=${loc.lat},${loc.lng}&destination=${s.lat},${s.lng}`);

// Dipakai sebagai tab "Peta" (tanpa tombol kembali). Lokasi pengguna dijamin sudah ada (diatur setelah login).
export default function StoresScreen({ navigation, route }) {
  const { location, setLocation } = useApp();
  const { isTablet, height } = useResponsive();
  const scrollRef = useRef(null);
  const recipe = route.params?.recipeId ? byId(route.params.recipeId) : null;
  const isTab = route.name === 'Map';

  const [busy, setBusy] = useState(false);
  const [locError, setLocError] = useState('');
  const [radiusM, setRadiusM] = useState(3000);
  const [filter, setFilter] = useState('all');
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selected, setSelected] = useState(null);
  const [reload, setReload] = useState(0);
  const [ing, setIng] = useState('');

  const refreshGps = async () => {
    setBusy(true);
    setLocError('');
    try {
      const mode = location?.mode === 'balanced' ? 'balanced' : 'high';
      const loc = await getCurrentLocation(mode);
      setLocation(loc);
      const label = await reverseGeocode(loc.lat, loc.lng);
      if (label) setLocation({ ...loc, label });
    } catch (e) {
      setLocError(e.message || 'Gagal mengambil lokasi.');
    } finally {
      setBusy(false);
    }
  };

  const editLocation = () => navigation.navigate('LocationSetup', { editing: true });

  useEffect(() => {
    if (!location) return undefined;
    let cancelled = false;
    setLoading(true);
    setError('');
    fetchStores(location.lat, location.lng, radiusM)
      .then((s) => !cancelled && setStores(s))
      .catch((e) => !cancelled && setError(e.message))
      .finally(() => !cancelled && setLoading(false));
    return () => { cancelled = true; };
  }, [location?.lat, location?.lng, radiusM, reload]);

  const filtered = useMemo(() => (filter === 'all' ? stores : stores.filter((s) => s.group === filter)), [stores, filter]);
  const counts = useMemo(() => stores.reduce((a, s) => ({ ...a, [s.group]: (a[s.group] || 0) + 1 }), {}), [stores]);

  const groups = useMemo(() => {
    if (!recipe) return null;
    const g = { fresh: [], meat: [], supermarket: [] };
    recipe.ingredients.filter((i) => !isPlain(i.name)).forEach((i) => g[ingredientGroup(i.name)].push(i.name));
    return g;
  }, [recipe]);

  const ingTerm = ing.trim();
  const ingGroup = ingTerm.length >= 2 ? ingredientGroup(ingTerm) : null;

  if (!location) return null; // RootNavigator menampilkan layar atur lokasi lebih dulu

  const acc = accuracyInfo(location.accuracy);
  const modeLabel = location.mode === 'manual' || location.source === 'manual' ? 'Dipilih manual' : (ACCURACY_MODES[location.mode]?.title || 'GPS');
  const nearest = stores[0];
  const mapH = isTablet ? Math.max(480, height - 240) : 340;

  const select = (id) => {
    setSelected(id);
    if (!isTablet) scrollRef.current?.scrollTo({ y: 0, animated: true });
  };
  const dismissRecipe = () => navigation.setParams({ recipeId: undefined });

  const list = (
    <View>
      {loading ? <ActivityIndicator color={colors.primary} style={{ marginVertical: 24 }} /> : null}
      {error ? (
        <View style={styles.errBox}>
          <Text style={{ color: colors.danger, marginBottom: 8 }}>{error}</Text>
          <AppButton title="Coba lagi" small variant="soft" onPress={() => setReload((r) => r + 1)} />
        </View>
      ) : null}
      {!loading && !error && filtered.length === 0 ? (
        <Text style={{ color: colors.muted, textAlign: 'center', marginVertical: 24, lineHeight: 20 }}>
          Belum ada toko tercatat di radius ini. Data OpenStreetMap belum lengkap di semua daerah, jadi coba perluas radius, ganti filter, atau cari lewat Google Maps.
        </Text>
      ) : null}
      {filtered.map((s) => (
        <Pressable key={s.id} onPress={() => select(s.id)} style={[styles.row, shadow, selected === s.id && { borderColor: colors.primary }]}>
          <View style={styles.icon}><Ionicons name={s.icon} size={20} color={colors.primary} /></View>
          <View style={{ flex: 1, marginHorizontal: 12 }}>
            <Text style={styles.name} numberOfLines={1}>{s.name}</Text>
            <Text style={styles.sub} numberOfLines={1}>{s.label}{s.address ? ` · ${s.address}` : ''}</Text>
            {s.hours ? <Text style={styles.sub} numberOfLines={1}>🕒 {s.hours}</Text> : null}
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={styles.dist}>{s.distText}</Text>
            <Pressable onPress={() => mapsRoute(s, location)} hitSlop={6} style={styles.routeBtn}>
              <Ionicons name="navigate-outline" size={14} color="#fff" /><Text style={{ color: '#fff', fontSize: 12, fontWeight: '700', marginLeft: 4 }}>Rute</Text>
            </Pressable>
          </View>
        </Pressable>
      ))}
    </View>
  );

  const map = <StoreMap center={location} stores={filtered} selectedId={selected} onSelect={setSelected} height={mapH} />;

  return (
    <Screen scrollRef={scrollRef}>
      {isTab ? <Text style={styles.title}>Toko terdekat</Text> : <ScreenHeader title="Toko terdekat" onBack={() => navigation.goBack()} />}

      <View style={[styles.locCard, shadow]}>
        <Ionicons name="location" size={22} color={colors.primary} />
        <View style={{ flex: 1, marginLeft: 10 }}>
          <Text style={{ fontWeight: '800', color: colors.text }} numberOfLines={2}>{location.label}</Text>
          <Text style={{ fontSize: 12, fontWeight: '700', color: LEVEL_COLOR[acc.level], marginTop: 2 }}>{acc.text} · {modeLabel}</Text>
        </View>
      </View>
      <View style={{ flexDirection: 'row', gap: 8, marginTop: 10 }}>
        <AppButton title="Ubah lokasi" icon="create-outline" small variant="soft" onPress={editLocation} style={{ flex: 1 }} />
        <AppButton title="Perbarui GPS" icon="locate" small variant="soft" loading={busy} onPress={refreshGps} style={{ flex: 1 }} />
      </View>
      {acc.level === 'low' || acc.level === 'bad' ? (
        <Text style={styles.warn}>Akurasi lokasi rendah, jarak bisa meleset. Nyalakan GPS lalu tekan Perbarui GPS, atau tentukan posisi tepat lewat Ubah lokasi (geser pin di peta).</Text>
      ) : null}
      {locError ? <Text style={styles.err}>{locError}</Text> : null}

      {recipe && groups ? (
        <View style={styles.guide}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
            <Text style={{ flex: 1, fontWeight: '800', color: colors.primaryDark }}>Bahan untuk {recipe.title}</Text>
            <Pressable onPress={dismissRecipe} hitSlop={8}><Ionicons name="close" size={20} color={colors.muted} /></Pressable>
          </View>
          {Object.entries(groups).filter(([, v]) => v.length).map(([g, items]) => {
            const n = (counts[g] || 0) + (g === 'supermarket' ? counts.convenience || 0 : 0);
            return (
              <View key={g} style={styles.guideRow}>
                <Text style={{ fontSize: 12, fontWeight: '800', color: colors.olive }}>{GROUP_LABEL[g]}</Text>
                <Text style={{ color: colors.text, fontSize: 13, marginTop: 2 }}>{items.join(', ')}</Text>
                <Text style={{ color: colors.muted, fontSize: 12, marginTop: 4 }}>
                  {loading ? 'Memuat toko…' : n ? `${n} toko jenis ini dalam ${radiusM / 1000} km dari lokasimu` : `Belum ada toko jenis ini tercatat dalam ${radiusM / 1000} km`}
                </Text>
                <View style={{ flexDirection: 'row', gap: 8, marginTop: 8 }}>
                  <AppButton title="Tampilkan di peta" small variant="soft" onPress={() => setFilter(g)} />
                  <AppButton title="Cari di Google Maps" icon="open-outline" small variant="outline" onPress={() => mapsSearch(GROUP_QUERY[g], location)} />
                </View>
              </View>
            );
          })}
          <Text style={{ fontSize: 11, color: colors.muted }}>Data toko dari OpenStreetMap tidak memuat stok. Kami menyarankan jenis toko yang umumnya menjual bahan tersebut. Hubungi toko untuk memastikan ketersediaan.</Text>
        </View>
      ) : null}

      <View style={styles.ingBox}>
        <Ionicons name="search" size={18} color={colors.muted} />
        <TextInput
          value={ing} onChangeText={setIng} placeholder="Cari bahan: tempe, ikan, kangkung, tahu…" placeholderTextColor="#A5ADA6"
          style={[styles.ingInput, { outlineStyle: 'none' }]} accessibilityLabel="Cari bahan"
        />
        {ing ? <Ionicons name="close-circle" size={18} color={colors.muted} onPress={() => setIng('')} /> : null}
      </View>
      {ingGroup ? (
        <View style={styles.guide}>
          <Text style={{ color: colors.text, fontSize: 13, lineHeight: 19 }}>
            <Text style={{ fontWeight: '800' }}>{ingTerm}</Text> umumnya dijual di <Text style={{ fontWeight: '800' }}>{GROUP_LABEL[ingGroup]}</Text>.
          </Text>
          <View style={{ flexDirection: 'row', gap: 8, marginTop: 8, flexWrap: 'wrap' }}>
            <AppButton title="Tampilkan di peta" small variant="soft" onPress={() => setFilter(ingGroup)} />
            <AppButton title={`Cari "${ingTerm}" di Google Maps`} icon="open-outline" small variant="outline" onPress={() => mapsSearch(`toko ${ingTerm}`, location)} />
          </View>
        </View>
      ) : null}

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 14 }}>
        {RADII.map((r) => <Chip key={r} label={`${r / 1000} km`} icon="radio-button-on-outline" active={radiusM === r} onPress={() => setRadiusM(r)} />)}
      </ScrollView>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 10 }}>
        {FILTERS.map((f) => <Chip key={f.key} label={f.key === 'all' ? f.label : `${f.label}${counts[f.key] ? ` (${counts[f.key]})` : ''}`} active={filter === f.key} onPress={() => setFilter(f.key)} />)}
      </ScrollView>

      {nearest && !loading ? (
        <Pressable onPress={() => select(nearest.id)} style={styles.nearest}>
          <Ionicons name="flag" size={20} color="#fff" />
          <View style={{ flex: 1, marginLeft: 10 }}>
            <Text style={{ color: '#fff', fontWeight: '800' }} numberOfLines={1}>Terdekat: {nearest.name}</Text>
            <Text style={{ color: 'rgba(255,255,255,0.85)', fontSize: 12 }}>{nearest.label} · {nearest.distText} dari lokasimu</Text>
          </View>
        </Pressable>
      ) : null}

      <SectionHeader title={`${filtered.length} toko dalam ${radiusM / 1000} km`} />
      {isTablet ? (
        <View style={{ flexDirection: 'row', gap: 16 }}>
          <View style={{ flex: 1.25 }}>{map}</View>
          <View style={{ flex: 1, maxHeight: mapH }}><ScrollView showsVerticalScrollIndicator={false}>{list}</ScrollView></View>
        </View>
      ) : (
        <>
          {map}
          <View style={{ marginTop: 14 }}>{list}</View>
        </>
      )}
      <Text style={styles.credit}>Data peta & toko © kontributor OpenStreetMap. Jam buka dan stok bisa berbeda, hubungi toko untuk memastikan.</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 30, fontWeight: '800', color: colors.text, marginTop: 14, marginBottom: 12 },
  err: { color: colors.danger, fontSize: 13, marginTop: 10 },
  locCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: radius.lg, padding: 14 },
  warn: { color: '#B25E12', backgroundColor: '#FDF0DD', padding: 10, borderRadius: radius.md, marginTop: 10, fontSize: 12, lineHeight: 17 },
  guide: { backgroundColor: '#E8F2E4', borderRadius: radius.md, padding: 14, marginTop: 14 },
  guideRow: { marginBottom: 12, paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: 'rgba(47,93,58,0.15)' },
  ingBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: radius.pill, borderWidth: 1.5, borderColor: colors.border, height: 46, paddingHorizontal: 16, marginTop: 14 },
  ingInput: { flex: 1, marginLeft: 10, fontSize: 14, color: colors.text, height: '100%' },
  nearest: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.primary, borderRadius: radius.md, padding: 14, marginTop: 14 },
  row: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: radius.md, padding: 12, marginBottom: 10, borderWidth: 1.5, borderColor: 'transparent' },
  icon: { width: 42, height: 42, borderRadius: 21, backgroundColor: colors.chip, alignItems: 'center', justifyContent: 'center' },
  name: { fontSize: 15, fontWeight: '800', color: colors.text },
  sub: { fontSize: 12, color: colors.muted, marginTop: 2 },
  dist: { fontSize: 15, fontWeight: '800', color: colors.olive },
  routeBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.primary, paddingHorizontal: 10, paddingVertical: 5, borderRadius: radius.pill, marginTop: 6 },
  errBox: { backgroundColor: '#FDECEC', borderRadius: radius.md, padding: 14, marginBottom: 10 },
  credit: { fontSize: 11, color: colors.muted, textAlign: 'center', marginTop: 18, lineHeight: 16 },
});

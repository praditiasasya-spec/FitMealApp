import React, { useCallback, useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Screen from '../components/Screen';
import ScreenHeader from '../components/ScreenHeader';
import AppButton from '../components/AppButton';
import LocationPicker from '../components/LocationPicker';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import useResponsive from '../hooks/useResponsive';
import { ACCURACY_MODES, getCurrentLocation, searchPlaces, reverseGeocode } from '../services/locationService';
import { accuracyInfo } from '../utils/geo';
import { colors, radius, shadow } from '../theme';

const MODES = [
  ACCURACY_MODES.high,
  ACCURACY_MODES.balanced,
  { key: 'manual', icon: 'pin', title: 'Manual (alamat / pin di peta)', desc: 'Ketik alamat atau ketuk peta untuk menaruh pin. Cocok jika GPS tidak tersedia atau ingin memilih lokasi lain.' },
];
const LEVEL_COLOR = { good: colors.success, ok: colors.success, low: colors.accent, bad: colors.danger, manual: colors.primary };

// Dipakai dua cara:
//  - GERBANG setelah login/daftar (lokasi belum ada): tanpa tombol kembali, wajib disimpan.
//  - Ubah lokasi (route.params.editing): ada tombol kembali.
export default function LocationSetupScreen({ navigation, route }) {
  const editing = !!route.params?.editing;
  const { location, lastLocation, setLocation } = useApp();
  const { user } = useAuth();
  const { isTablet, height } = useResponsive();

  const [mode, setMode] = useState(location?.mode && MODES.some((m) => m.key === location.mode) ? location.mode : 'high');
  const [draft, setDraft] = useState(location ? { ...location, zoom: 16 } : null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [searching, setSearching] = useState(false);

  const first = (user?.name || '').split(' ')[0];
  const acc = draft ? accuracyInfo(draft.accuracy) : null;
  const mapH = isTablet ? Math.max(380, Math.min(520, height - 260)) : 320;

  const useGps = async (m) => {
    setBusy(true);
    setError('');
    setResults([]);
    try {
      const loc = await getCurrentLocation(m);
      setDraft({ ...loc, zoom: 17 });
      const label = await reverseGeocode(loc.lat, loc.lng);
      if (label) setDraft((d) => (d && d.at === loc.at ? { ...d, label } : d));
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  };

  const chooseMode = (m) => {
    setMode(m);
    setError('');
    if (m !== 'manual') useGps(m);
  };

  const onPick = useCallback(async (lat, lng) => {
    const at = Date.now();
    setError('');
    setDraft({ lat, lng, accuracy: null, label: 'Titik yang kamu pilih', source: 'manual', mode: 'manual', at, zoom: 17 });
    const label = await reverseGeocode(lat, lng);
    if (label) setDraft((d) => (d && d.at === at ? { ...d, label } : d));
  }, []);

  const search = async () => {
    if (query.trim().length < 3) return setError('Tulis alamat atau nama daerah minimal 3 huruf.');
    setSearching(true);
    setError('');
    try {
      setResults(await searchPlaces(query.trim()));
    } catch (e) {
      setResults([]);
      setError(e.message);
    } finally {
      setSearching(false);
    }
  };

  const chooseResult = (r) => {
    setResults([]);
    setQuery('');
    setDraft({ lat: r.lat, lng: r.lng, accuracy: null, label: r.label, source: 'manual', mode: 'manual', at: Date.now(), zoom: 17 });
  };

  const useLast = () => {
    setError('');
    setMode(lastLocation.mode || 'manual');
    setDraft({ ...lastLocation, zoom: 16 });
  };

  const save = () => {
    const { zoom, ...clean } = draft;
    setLocation({ ...clean, mode: mode === 'manual' ? 'manual' : clean.mode || mode, at: Date.now() });
    if (editing) navigation.goBack();
  };

  const controls = (
    <View>
      <Text style={styles.sectionLabel}>1. Pilih tingkat akurasi</Text>
      {MODES.map((m) => {
        const on = mode === m.key;
        return (
          <Pressable key={m.key} onPress={() => chooseMode(m.key)} style={[styles.mode, shadow, on && styles.modeOn]} accessibilityRole="radio" accessibilityState={{ selected: on }}>
            <View style={[styles.modeIcon, on && { backgroundColor: colors.primary }]}>
              <Ionicons name={m.icon} size={20} color={on ? '#fff' : colors.primary} />
            </View>
            <View style={{ flex: 1, marginHorizontal: 12 }}>
              <Text style={styles.modeTitle}>{m.title}</Text>
              <Text style={styles.modeDesc}>{m.desc}</Text>
            </View>
            <Ionicons name={on ? 'radio-button-on' : 'radio-button-off'} size={22} color={on ? colors.primary : colors.muted} />
          </Pressable>
        );
      })}

      {mode !== 'manual' ? (
        <AppButton
          title={busy ? 'Mencari lokasi…' : draft?.source === 'gps' ? 'Ambil ulang lokasi' : 'Gunakan lokasi saya'}
          icon="locate" variant="accent" loading={busy} onPress={() => useGps(mode)} style={{ marginTop: 6 }}
        />
      ) : (
        <View>
          <View style={{ flexDirection: 'row', gap: 8, marginTop: 6 }}>
            <TextInput
              value={query} onChangeText={setQuery} onSubmitEditing={search} returnKeyType="search"
              placeholder="Contoh: Jl. Tukad Pakerisan, Denpasar" placeholderTextColor="#A5ADA6"
              style={[styles.input, { outlineStyle: 'none' }]} accessibilityLabel="Cari alamat"
            />
            <Pressable onPress={search} style={styles.searchBtn} accessibilityLabel="Cari">
              {searching ? <ActivityIndicator color="#fff" /> : <Ionicons name="search" size={22} color="#fff" />}
            </Pressable>
          </View>
          {results.map((r) => (
            <Pressable key={r.id} onPress={() => chooseResult(r)} style={styles.result}>
              <Ionicons name="location-outline" size={18} color={colors.primary} />
              <Text style={{ flex: 1, marginLeft: 8, color: colors.text, fontSize: 13 }} numberOfLines={2}>{r.full}</Text>
            </Pressable>
          ))}
        </View>
      )}

      {lastLocation && (!draft || draft.lat !== lastLocation.lat) ? (
        <Pressable onPress={useLast} style={styles.last}>
          <Ionicons name="time-outline" size={18} color={colors.olive} />
          <Text style={{ flex: 1, marginLeft: 8, color: colors.olive, fontWeight: '700', fontSize: 13 }} numberOfLines={1}>Pakai lokasi terakhir: {lastLocation.label}</Text>
        </Pressable>
      ) : null}

      {error ? <Text style={styles.err}>{error}</Text> : null}
    </View>
  );

  const confirm = (
    <View>
      <Text style={styles.sectionLabel}>2. Periksa dan sesuaikan</Text>
      {draft ? (
        <View style={[styles.card, shadow]}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Ionicons name="location" size={22} color={colors.primary} />
            <View style={{ flex: 1, marginLeft: 10 }}>
              <Text style={{ fontWeight: '800', color: colors.text }} numberOfLines={2}>{draft.label}</Text>
              <Text style={{ fontSize: 12, fontWeight: '700', color: LEVEL_COLOR[acc.level], marginTop: 2 }}>{acc.text}</Text>
            </View>
          </View>
          {acc.level === 'low' || acc.level === 'bad' ? (
            <Text style={styles.warn}>Akurasi masih rendah, jarak ke toko bisa meleset. Coba di tempat terbuka, pilih mode Presisi tinggi, atau geser pin di peta ke posisi yang benar.</Text>
          ) : (
            <Text style={styles.tip}>Posisi sudah pas? Kalau belum, geser pin atau ketuk titik lain di peta.</Text>
          )}
        </View>
      ) : (
        <Text style={styles.tip}>Belum ada lokasi. Gunakan GPS, ketik alamat, atau ketuk peta untuk menaruh pin.</Text>
      )}
    </View>
  );

  const map = <LocationPicker point={draft} onPick={onPick} height={mapH} />;

  return (
    <Screen maxWidth={980}>
      <ScreenHeader title={editing ? 'Ubah lokasi' : 'Atur lokasimu'} onBack={editing ? () => navigation.goBack() : undefined} />
      {!editing ? (
        <View style={[styles.hero, shadow]}>
          <View style={styles.pin}><Ionicons name="location" size={30} color="#fff" /></View>
          <View style={{ flex: 1, marginLeft: 14 }}>
            <Text style={styles.heroTitle}>{first ? `Halo, ${first}!` : 'Halo!'} Di mana kamu sekarang?</Text>
            <Text style={styles.heroText}>Lokasi wajib diisi agar kami bisa menampilkan toko bahan makanan terdekat dan jaraknya di peta. Lokasimu hanya disimpan di perangkat ini.</Text>
          </View>
        </View>
      ) : null}

      <View style={isTablet ? { flexDirection: 'row', gap: 20, marginTop: 6 } : { marginTop: 6 }}>
        <View style={isTablet ? { flex: 1 } : null}>
          {controls}
          {!isTablet ? <View style={{ marginTop: 14 }}>{map}</View> : null}
          {confirm}
          <AppButton
            title={editing ? 'Simpan lokasi' : 'Simpan lokasi & lanjut'} icon="checkmark-circle" disabled={!draft}
            onPress={save} style={{ marginTop: 14 }}
          />
          <Text style={styles.hint}>Di web, browser akan meminta izin lokasi: pilih "Izinkan". GPS di browser hanya berfungsi lewat HTTPS atau localhost.</Text>
        </View>
        {isTablet ? <View style={{ flex: 1.2 }}><View style={{ marginTop: 26 }}>{map}</View></View> : null}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: radius.xl, padding: 18, marginTop: 4 },
  pin: { width: 60, height: 60, borderRadius: 30, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  heroTitle: { fontSize: 18, fontWeight: '800', color: colors.text },
  heroText: { color: colors.muted, fontSize: 13, lineHeight: 19, marginTop: 4 },
  sectionLabel: { fontSize: 13, fontWeight: '800', color: colors.olive, marginTop: 18, marginBottom: 10, textTransform: 'uppercase', letterSpacing: 0.5 },
  mode: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: radius.md, padding: 12, marginBottom: 10, borderWidth: 1.5, borderColor: 'transparent' },
  modeOn: { borderColor: colors.primary },
  modeIcon: { width: 42, height: 42, borderRadius: 21, backgroundColor: colors.chip, alignItems: 'center', justifyContent: 'center' },
  modeTitle: { fontSize: 15, fontWeight: '800', color: colors.text },
  modeDesc: { fontSize: 12, color: colors.muted, lineHeight: 17, marginTop: 2 },
  input: { flex: 1, height: 48, borderRadius: radius.md, borderWidth: 1.5, borderColor: colors.border, paddingHorizontal: 14, fontSize: 15, color: colors.text, backgroundColor: '#fff' },
  searchBtn: { width: 48, height: 48, borderRadius: 24, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  result: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', padding: 12, borderRadius: radius.md, marginTop: 8, borderWidth: 1, borderColor: colors.border },
  last: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F1F4E4', padding: 12, borderRadius: radius.md, marginTop: 12 },
  err: { color: colors.danger, backgroundColor: '#FDECEC', padding: 10, borderRadius: 10, fontSize: 13, marginTop: 12, lineHeight: 18 },
  card: { backgroundColor: '#fff', borderRadius: radius.lg, padding: 14 },
  warn: { color: '#B25E12', backgroundColor: '#FDF0DD', padding: 10, borderRadius: radius.md, marginTop: 10, fontSize: 12, lineHeight: 17 },
  tip: { color: colors.muted, fontSize: 12, lineHeight: 17, marginTop: 8 },
  hint: { color: colors.muted, fontSize: 11, textAlign: 'center', marginTop: 14, lineHeight: 16 },
});

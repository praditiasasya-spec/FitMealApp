import React from 'react';
import { View, Text, Pressable, Linking, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import Screen from '../components/Screen';
import ScreenHeader from '../components/ScreenHeader';
import HydrationCalc from '../components/HydrationCalc';
import AppButton from '../components/AppButton';
import { articleById, articles } from '../data/articles';
import { useApp } from '../context/AppContext';
import { colors, radius } from '../theme';

// Ukuran huruf: dibuat besar-kecil agar nyaman dibaca anak muda maupun lansia.
const SIZES = [
  { key: 's', label: 'A', font: 14, line: 22 },
  { key: 'm', label: 'A', font: 16, line: 26 },
  { key: 'l', label: 'A', font: 19, line: 31 },
];

function Plate() {
  return (
    <View style={styles.plate}>
      <View style={styles.plateHalf}>
        <View style={[styles.plateBox, { flex: 3, backgroundColor: '#A8D08D' }]}><Text style={styles.plateText}>🥦 Sayur</Text><Text style={styles.plateSub}>lebih banyak</Text></View>
        <View style={[styles.plateBox, { flex: 2, backgroundColor: '#F7C873' }]}><Text style={styles.plateText}>🍌 Buah</Text></View>
      </View>
      <View style={styles.plateHalf}>
        <View style={[styles.plateBox, { flex: 3, backgroundColor: '#E8D9A8' }]}><Text style={styles.plateText}>🍚 Makanan pokok</Text><Text style={styles.plateSub}>lebih banyak</Text></View>
        <View style={[styles.plateBox, { flex: 2, backgroundColor: '#E9A99A' }]}><Text style={styles.plateText}>🐟 Lauk-pauk</Text></View>
      </View>
    </View>
  );
}

function Block({ b, size }) {
  const p = { fontSize: size.font, lineHeight: size.line };
  switch (b.t) {
    case 'h':
      return <Text style={[styles.h, { fontSize: size.font + 5 }]}>{b.text}</Text>;
    case 'p':
      return <Text style={[styles.p, p]}>{b.text}</Text>;
    case 'ul':
      return (
        <View style={{ marginBottom: 6 }}>
          {b.items.map((it) => (
            <View key={it} style={{ flexDirection: 'row', marginBottom: 6 }}>
              <Text style={[styles.bullet, { lineHeight: size.line }]}>•</Text>
              <Text style={[styles.p, p, { flex: 1, marginBottom: 0 }]}>{it}</Text>
            </View>
          ))}
        </View>
      );
    case 'ol':
      return (
        <View style={{ marginBottom: 6 }}>
          {b.items.map((it, i) => (
            <View key={it} style={{ flexDirection: 'row', marginBottom: 8 }}>
              <View style={styles.num}><Text style={{ color: '#fff', fontWeight: '800', fontSize: 12 }}>{i + 1}</Text></View>
              <Text style={[styles.p, p, { flex: 1, marginBottom: 0 }]}>{it}</Text>
            </View>
          ))}
        </View>
      );
    case 'table':
      return (
        <View style={styles.table}>
          {b.rows.map((row, i) => (
            <View key={i} style={[styles.tr, i === 0 && { backgroundColor: colors.sageLight }, i > 0 && { borderTopWidth: 1, borderTopColor: colors.border }]}>
              {row.map((c, j) => (
                <Text key={j} style={[styles.td, { fontSize: size.font - 2, lineHeight: size.line - 5 }, j === 0 && { flex: 2 }, i === 0 && { fontWeight: '800' }]}>{c}</Text>
              ))}
            </View>
          ))}
        </View>
      );
    case 'tiles':
      return (
        <View style={styles.tiles}>
          {b.items.map((it) => (
            <View key={it.label} style={styles.tile}>
              <Text style={styles.tileBig}>{it.big}</Text>
              <Text style={styles.tileLabel}>{it.label}</Text>
              {it.sub ? <Text style={styles.tileSub}>{it.sub}</Text> : null}
            </View>
          ))}
        </View>
      );
    case 'plate':
      return <Plate />;
    case 'callout':
      return (
        <View style={[styles.callout, b.tone === 'warn' ? { backgroundColor: '#FDF0DD', borderColor: colors.accent } : { backgroundColor: '#E8F2E4', borderColor: colors.sage }]}>
          <Ionicons name={b.tone === 'warn' ? 'warning-outline' : 'information-circle-outline'} size={22} color={b.tone === 'warn' ? '#C4651B' : colors.primary} />
          <Text style={[styles.p, p, { flex: 1, marginLeft: 10, marginBottom: 0 }]}>{b.text}</Text>
        </View>
      );
    case 'calc':
      return <HydrationCalc />;
    default:
      return null;
  }
}

export default function ArticleDetailScreen({ navigation, route }) {
  const a = articleById(route.params?.id);
  const { settings, setSetting } = useApp();
  const size = SIZES.find((s) => s.key === settings.readSize) || SIZES[1];
  const others = articles.filter((x) => x.id !== a.id).slice(0, 3);

  return (
    <Screen maxWidth={760}>
      <ScreenHeader title="Artikel" onBack={() => navigation.goBack()} />
      <LinearGradient colors={[colors.primaryDark, colors.olive]} style={styles.hero}>
        <Text style={{ fontSize: 46 }}>{a.emoji}</Text>
        <View style={styles.pills}>
          <Text style={styles.pill}>{a.category}</Text>
          <Text style={styles.pill}>👥 {a.audience}</Text>
        </View>
        <Text style={styles.title}>{a.title}</Text>
        <Text style={styles.meta}>{a.meta}</Text>
      </LinearGradient>

      <View style={styles.sizeRow}>
        <Text style={{ color: colors.muted, fontSize: 13, fontWeight: '600', flex: 1 }}>Ukuran huruf</Text>
        {SIZES.map((s, i) => (
          <Pressable key={s.key} onPress={() => setSetting('readSize', s.key)} accessibilityLabel={`Ukuran huruf ${['kecil', 'sedang', 'besar'][i]}`}
            style={[styles.sizeBtn, size.key === s.key && styles.sizeBtnOn]}>
            <Text style={{ fontWeight: '800', fontSize: 12 + i * 4, color: size.key === s.key ? '#fff' : colors.text }}>{s.label}</Text>
          </Pressable>
        ))}
      </View>

      {a.summary?.length ? (
        <View style={styles.summary}>
          <Text style={styles.summaryTitle}>⭐ Intinya</Text>
          {a.summary.map((s) => (
            <View key={s} style={{ flexDirection: 'row', marginTop: 8 }}>
              <Ionicons name="checkmark-circle" size={20} color={colors.primary} style={{ marginTop: size.line / 2 - 10 }} />
              <Text style={[styles.p, { flex: 1, marginLeft: 8, marginBottom: 0, fontSize: size.font, lineHeight: size.line }]}>{s}</Text>
            </View>
          ))}
        </View>
      ) : null}

      <View style={{ marginTop: 10 }}>
        {a.blocks.map((b, i) => <Block key={i} b={b} size={size} />)}
      </View>

      <Text style={[styles.h, { marginTop: 22 }]}>Sumber</Text>
      {a.sources.map((s) => (
        <Pressable key={s.url} onPress={() => Linking.openURL(s.url)} style={{ flexDirection: 'row', marginBottom: 8 }}>
          <Ionicons name="link-outline" size={16} color={colors.olive} style={{ marginTop: 2, marginRight: 8 }} />
          <Text style={{ flex: 1, color: colors.olive, textDecorationLine: 'underline', fontSize: 13 }}>{s.name}</Text>
        </Pressable>
      ))}

      <AppButton title="Lihat resep sehat 🥗" variant="soft" style={{ marginTop: 18 }} onPress={() => navigation.navigate('MainTabs', { screen: 'Recipes' })} />
      <AppButton title="Cari bahan di toko terdekat" icon="location-outline" style={{ marginTop: 10 }} onPress={() => navigation.navigate('MainTabs', { screen: 'Map' })} />

      <Text style={[styles.h, { marginTop: 26 }]}>Baca juga</Text>
      {others.map((o) => (
        <Pressable key={o.id} style={styles.related} onPress={() => navigation.push('ArticleDetail', { id: o.id })}>
          <Text style={{ fontSize: 28 }}>{o.emoji}</Text>
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={{ fontWeight: '800', color: colors.text, fontSize: 14, lineHeight: 20 }}>{o.title}</Text>
            <Text style={{ color: colors.muted, fontSize: 12, marginTop: 2 }}>{o.meta}</Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color={colors.muted} />
        </Pressable>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: { borderRadius: radius.xl, padding: 22 },
  pills: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 10 },
  pill: { color: '#fff', backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: radius.pill, fontSize: 12, fontWeight: '700', overflow: 'hidden' },
  title: { fontSize: 24, fontWeight: '800', color: '#fff', marginTop: 10, lineHeight: 31 },
  meta: { color: 'rgba(255,255,255,0.85)', marginTop: 8, fontSize: 13 },
  sizeRow: { flexDirection: 'row', alignItems: 'center', marginTop: 14, gap: 8 },
  sizeBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#fff', borderWidth: 1.5, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' },
  sizeBtnOn: { backgroundColor: colors.primary, borderColor: colors.primary },
  summary: { backgroundColor: '#fff', borderRadius: radius.lg, borderWidth: 1.5, borderColor: colors.sage, padding: 16, marginTop: 14 },
  summaryTitle: { fontSize: 17, fontWeight: '800', color: colors.primaryDark },
  h: { fontSize: 20, fontWeight: '800', color: colors.primaryDark, marginTop: 20, marginBottom: 8 },
  p: { fontSize: 16, lineHeight: 26, color: colors.text, marginBottom: 10 },
  bullet: { color: colors.olive, fontSize: 18, marginRight: 10 },
  num: { width: 24, height: 24, borderRadius: 12, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center', marginRight: 10, marginTop: 2 },
  table: { borderWidth: 1, borderColor: colors.border, borderRadius: radius.md, overflow: 'hidden', backgroundColor: '#fff', marginVertical: 8 },
  tr: { flexDirection: 'row', padding: 12 },
  td: { flex: 1, fontSize: 13, color: colors.text },
  callout: { flexDirection: 'row', alignItems: 'flex-start', padding: 14, borderRadius: radius.md, borderWidth: 1, marginVertical: 10 },
  tiles: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginVertical: 10 },
  tile: { flexGrow: 1, flexBasis: 140, backgroundColor: colors.cream, borderRadius: radius.md, padding: 14, alignItems: 'center', borderWidth: 1, borderColor: colors.border },
  tileBig: { fontSize: 30, fontWeight: '800', color: colors.olive },
  tileLabel: { fontSize: 14, fontWeight: '800', color: colors.text, marginTop: 2 },
  tileSub: { fontSize: 12, color: colors.muted, textAlign: 'center', marginTop: 3 },
  plate: { flexDirection: 'row', height: 190, borderRadius: 95, borderWidth: 6, borderColor: '#E4E0D2', backgroundColor: '#fff', overflow: 'hidden', marginVertical: 14, alignSelf: 'center', width: '100%', maxWidth: 420 },
  plateHalf: { flex: 1 },
  plateBox: { alignItems: 'center', justifyContent: 'center', padding: 4 },
  plateText: { fontSize: 13, fontWeight: '800', color: '#2B2B2B', textAlign: 'center' },
  plateSub: { fontSize: 10, color: '#4A4A4A' },
  related: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: radius.lg, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: colors.border },
});

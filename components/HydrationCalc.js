import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Chip from './Chip';
import { useApp } from '../context/AppContext';
import { colors, radius } from '../theme';

// Kalkulator ACUAN (bukan resep dokter): menampilkan angka EFSA & National Academies.
const REF = {
  pria: { efsa: 2.5, nasem: 3.7 },
  wanita: { efsa: 2.0, nasem: 2.7 },
};
const L = (n) => `${n.toFixed(1).replace('.', ',')} L`;

const NOTES = {
  ringan: 'Aktivitas ringan di iklim sedang: angka acuan di bawah biasanya sudah mewakili.',
  aktif: 'Berolahraga atau berkeringat banyak: kebutuhan naik. Sesuaikan dengan rasa haus dan jumlah keringat, dan jangan minum lebih dari sekitar 1 L per jam.',
  panas: 'Sangat aktif di cuaca panas: kebutuhan total air bisa mencapai 6 L atau lebih per hari (National Academies). Ganti juga elektrolit, jangan hanya air putih.',
};

export default function HydrationCalc() {
  const [sex, setSex] = useState('wanita');
  const [act, setAct] = useState('ringan');
  const r = REF[sex];
  const { waterTarget, setWaterTarget } = useApp();
  const target = Math.round(r.efsa * 0.8 * 1000);
  return (
    <View style={styles.card}>
      <Text style={styles.title}>💧 Kalkulator acuan hidrasi</Text>
      <Text style={styles.label}>Jenis kelamin (dewasa sehat)</Text>
      <View style={styles.row}>
        <Chip label="Wanita" active={sex === 'wanita'} onPress={() => setSex('wanita')} />
        <Chip label="Pria" active={sex === 'pria'} onPress={() => setSex('pria')} />
      </View>
      <Text style={styles.label}>Aktivitas & cuaca</Text>
      <View style={[styles.row, { flexWrap: 'wrap', rowGap: 8 }]}>
        <Chip label="Ringan" active={act === 'ringan'} onPress={() => setAct('ringan')} />
        <Chip label="Aktif" active={act === 'aktif'} onPress={() => setAct('aktif')} />
        <Chip label="Sangat aktif + panas" active={act === 'panas'} onPress={() => setAct('panas')} />
      </View>

      <View style={styles.result}>
        <View style={styles.cell}><Text style={styles.big}>{L(r.efsa)}</Text><Text style={styles.small}>Total air (EFSA)</Text></View>
        <View style={[styles.cell, styles.divider]}><Text style={styles.big}>{L(r.nasem)}</Text><Text style={styles.small}>Total air (Nat. Academies)</Text></View>
      </View>
      <Text style={styles.body}>
        Dari angka itu, sekitar 80% berasal dari minuman ({L(r.efsa * 0.8)} menurut EFSA) dan sekitar 20% dari makanan.
      </Text>
      <Text style={[styles.body, { marginTop: 8, fontWeight: '700' }]}>{NOTES[act]}</Text>
      <View style={[styles.row, { marginTop: 12 }]}>
        <Chip label={waterTarget === target ? `Target harian: ${target} ml ✓` : `Jadikan ${target} ml target harian`} active={waterTarget === target} onPress={() => setWaterTarget(target)} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', borderRadius: radius.lg, padding: 16, marginVertical: 14, borderWidth: 1.5, borderColor: colors.sage },
  title: { fontSize: 16, fontWeight: '800', color: colors.primaryDark, marginBottom: 6 },
  label: { fontSize: 12, fontWeight: '700', color: colors.muted, marginTop: 10, marginBottom: 8 },
  row: { flexDirection: 'row' },
  result: { flexDirection: 'row', backgroundColor: colors.cream, borderRadius: radius.md, paddingVertical: 14, marginTop: 14 },
  cell: { flex: 1, alignItems: 'center', paddingHorizontal: 6 },
  divider: { borderLeftWidth: 1, borderLeftColor: colors.border },
  big: { fontSize: 24, fontWeight: '800', color: colors.olive },
  small: { fontSize: 11, color: colors.muted, textAlign: 'center', marginTop: 2 },
  body: { fontSize: 13, color: colors.text, lineHeight: 19, marginTop: 12 },
});

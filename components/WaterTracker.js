import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Chip from './Chip';
import { useApp } from '../context/AppContext';
import { colors, radius } from '../theme';

export default function WaterTracker() {
  const { water, waterTarget, addWater } = useApp();
  const ml = water.date === new Date().toDateString() ? water.ml : 0;
  const pct = Math.min(100, Math.round((ml / waterTarget) * 100));
  return (
    <View style={styles.card}>
      <Text style={styles.title}>💧 Minum hari ini: {ml} / {waterTarget} ml</Text>
      <View style={styles.track}><View style={[styles.fill, { width: `${pct}%` }]} /></View>
      <View style={{ flexDirection: 'row' }}>
        <Chip label="+250 ml" onPress={() => addWater(250)} />
        <Chip label="+500 ml" onPress={() => addWater(500)} />
        <Chip label="-250 ml" onPress={() => addWater(-250)} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', borderRadius: radius.lg, padding: 16, marginTop: 14, borderWidth: 1, borderColor: colors.border },
  title: { fontSize: 15, fontWeight: '700', color: colors.text },
  track: { height: 10, borderRadius: 5, backgroundColor: colors.sageLight, marginVertical: 12, overflow: 'hidden' },
  fill: { height: 10, backgroundColor: colors.primary },
});

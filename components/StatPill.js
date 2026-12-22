import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, radius } from '../theme';

// Pill 3 kolom: "7 Minutes | 5 Ingredients | 190 Calories"
export default function StatPill({ items }) {
  return (
    <View style={styles.wrap}>
      {items.map((it, i) => (
        <View key={it.label} style={[styles.cell, i > 0 && styles.divider]}>
          <Text style={styles.value}>{it.value}</Text>
          <Text style={styles.label}>{it.label}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flexDirection: 'row', backgroundColor: '#ECECE6', borderRadius: radius.pill, paddingVertical: 10 },
  cell: { flex: 1, alignItems: 'center' },
  divider: { borderLeftWidth: 1, borderLeftColor: '#CFCFC4' },
  value: { fontSize: 17, fontWeight: '700', color: colors.olive },
  label: { fontSize: 11, fontWeight: '600', color: colors.text, marginTop: 2 },
});

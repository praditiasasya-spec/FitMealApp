import React from 'react';
import { View, Text } from 'react-native';
import { passwordRules, passwordScore } from '../utils/validators';
import { colors } from '../theme';

const LABELS = ['Sangat lemah', 'Lemah', 'Cukup', 'Kuat', 'Sangat kuat'];
const COLORS = [colors.border, colors.danger, colors.accent, '#9BBE3A', colors.success];

// Indikator kekuatan password (bagian "Security" pada rubrik)
export default function SecurityMeter({ password }) {
  const score = passwordScore(password);
  const rules = passwordRules(password);
  const items = [['length', '8+ karakter'], ['upper', 'Huruf besar'], ['number', 'Angka'], ['symbol', 'Simbol']];
  return (
    <View style={{ marginBottom: 14 }}>
      <View style={{ flexDirection: 'row', gap: 6 }}>
        {[1, 2, 3, 4].map((i) => (
          <View key={i} style={{ flex: 1, height: 5, borderRadius: 3, backgroundColor: i <= score ? COLORS[score] : colors.border }} />
        ))}
      </View>
      <Text style={{ fontSize: 12, color: COLORS[score], marginTop: 6, fontWeight: '600' }}>{password ? LABELS[score] : 'Buat password yang kuat'}</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 4 }}>
        {items.map(([k, label]) => (
          <Text key={k} style={{ fontSize: 11, marginRight: 12, color: rules[k] ? colors.success : colors.muted }}>
            {rules[k] ? '✓' : '○'} {label}
          </Text>
        ))}
      </View>
    </View>
  );
}

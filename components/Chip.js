import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius } from '../theme';

export default function Chip({ label, icon, emoji, active, onPress, style }) {
  return (
    <Pressable onPress={onPress} style={[styles.chip, active && styles.active, style]}>
      {icon ? <Ionicons name={icon} size={16} color={active ? colors.primary : colors.text} style={{ marginRight: 6 }} /> : null}
      {emoji ? <Text style={{ marginRight: 6 }}>{emoji}</Text> : null}
      <Text style={[styles.text, active && { color: colors.primary }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, height: 42, borderRadius: radius.pill, backgroundColor: '#fff', borderWidth: 1.5, borderColor: colors.border, marginRight: 10 },
  active: { backgroundColor: colors.sageLight, borderColor: colors.sage },
  text: { fontSize: 14, fontWeight: '600', color: colors.text },
});

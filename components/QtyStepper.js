import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius } from '../theme';

// Counter +/- (dipakai untuk porsi & jumlah bahan)
export default function QtyStepper({ label, onMinus, onPlus, wide, small }) {
  const size = small ? 28 : 36;
  const Btn = ({ icon, onPress }) => (
    <Pressable onPress={onPress} hitSlop={6} style={[styles.btn, { width: size, height: size, borderRadius: size / 2 }]}>
      <Ionicons name={icon} size={small ? 16 : 20} color={colors.primary} />
    </Pressable>
  );
  return (
    <View style={[styles.wrap, wide && styles.wide, small && { backgroundColor: 'transparent', padding: 0 }]}>
      <Btn icon="remove" onPress={onMinus} />
      <Text style={[styles.label, small && { fontSize: 13, minWidth: 54 }]}>{label}</Text>
      <Btn icon="add" onPress={onPlus} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#ECECE6', borderRadius: radius.pill, padding: 5 },
  wide: { alignSelf: 'stretch' },
  btn: { alignItems: 'center', justifyContent: 'center', borderWidth: 1.5, borderColor: colors.primary, backgroundColor: 'transparent' },
  label: { fontSize: 15, fontWeight: '700', color: colors.text, minWidth: 80, textAlign: 'center' },
});

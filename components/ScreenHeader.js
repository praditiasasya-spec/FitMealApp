import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme';

export default function ScreenHeader({ title, onBack, right, subtitle }) {
  return (
    <View style={styles.wrap}>
      {onBack ? (
        <Pressable onPress={onBack} style={styles.btn} hitSlop={8}>
          <Ionicons name="arrow-back" size={20} color={colors.text} />
        </Pressable>
      ) : <View style={{ width: 42 }} />}
      <View style={{ flex: 1, alignItems: 'center' }}>
        <Text style={styles.title}>{title}</Text>
        {subtitle ? <Text style={{ fontSize: 12, color: colors.muted }}>{subtitle}</Text> : null}
      </View>
      <View style={{ minWidth: 42, flexDirection: 'row', justifyContent: 'flex-end' }}>{right}</View>
    </View>
  );
}

export const IconBtn = ({ name, onPress, color = colors.text }) => (
  <Pressable onPress={onPress} style={[styles.btn, { marginLeft: 8 }]} hitSlop={8}>
    <Ionicons name={name} size={20} color={color} />
  </Pressable>
);

const styles = StyleSheet.create({
  wrap: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12 },
  btn: { width: 42, height: 42, borderRadius: 21, backgroundColor: '#fff', borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 19, fontWeight: '800', color: colors.text },
});

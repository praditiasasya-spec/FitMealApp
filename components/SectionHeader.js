import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { colors } from '../theme';

export default function SectionHeader({ title, action, onAction, style }) {
  return (
    <View style={[{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 22, marginBottom: 12 }, style]}>
      <Text style={{ fontSize: 19, fontWeight: '800', color: colors.text }}>{title}</Text>
      {action ? (
        <Pressable onPress={onAction} hitSlop={8}>
          <Text style={{ color: colors.olive, fontWeight: '700', fontSize: 14 }}>{action}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

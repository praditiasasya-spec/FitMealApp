import React from 'react';
import { View, Text } from 'react-native';
import { colors } from '../theme';
import AppButton from './AppButton';

export default function EmptyState({ emoji = '🍽️', title, message, actionTitle, onAction }) {
  return (
    <View style={{ alignItems: 'center', padding: 32 }}>
      <Text style={{ fontSize: 54 }}>{emoji}</Text>
      <Text style={{ fontSize: 18, fontWeight: '800', color: colors.text, marginTop: 10 }}>{title}</Text>
      <Text style={{ color: colors.muted, textAlign: 'center', marginTop: 6, marginBottom: 16 }}>{message}</Text>
      {actionTitle ? <AppButton title={actionTitle} onPress={onAction} small /> : null}
    </View>
  );
}

import React from 'react';
import { View, Text, Switch, StyleSheet } from 'react-native';
import Screen from '../components/Screen';
import ScreenHeader from '../components/ScreenHeader';
import AppButton from '../components/AppButton';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { confirmDialog } from '../utils/dialog';
import { colors, radius, shadow } from '../theme';

export default function SettingsScreen({ navigation }) {
  const { settings, setSetting, resetAll } = useApp();
  const { signOut, token } = useAuth();

  const rows = [
    ['notifications', 'Push notifications', 'Pengingat jadwal makan & promo'],
    ['reminders', 'Meal reminders', 'Ingatkan 30 menit sebelum waktu makan'],
    ['metric', 'Metric units', 'Gunakan gram/ml, bukan ons/cup'],
  ];

  return (
    <Screen maxWidth={640}>
      <ScreenHeader title="Settings" onBack={() => navigation.goBack()} />
      <View style={[styles.card, shadow]}>
        {rows.map(([key, title, sub], i) => (
          <View key={key} style={[styles.row, i > 0 && { borderTopWidth: 1, borderTopColor: colors.border }]}>
            <View style={{ flex: 1 }}>
              <Text style={{ fontWeight: '700', color: colors.text }}>{title}</Text>
              <Text style={{ fontSize: 12, color: colors.muted, marginTop: 2 }}>{sub}</Text>
            </View>
            <Switch value={!!settings[key]} onValueChange={(v) => setSetting(key, v)} trackColor={{ true: colors.sage, false: '#D8D8CF' }} thumbColor={settings[key] ? colors.primary : '#fff'} />
          </View>
        ))}
      </View>

      <View style={[styles.card, shadow, { marginTop: 16, padding: 16 }]}>
        <Text style={{ fontWeight: '800', color: colors.text }}>Keamanan sesi</Text>
        <Text style={{ fontSize: 12, color: colors.muted, marginTop: 6 }}>Token aktif (mock): {token ? `${token.slice(0, 14)}…` : '-'}</Text>
        <Text style={{ fontSize: 12, color: colors.muted, marginTop: 2 }}>Password disimpan sebagai hash SHA-256 + salt.</Text>
      </View>

      <AppButton title="Reset data aplikasi" variant="soft" style={{ marginTop: 20 }} onPress={() => confirmDialog('Reset data', 'Semua resep tersimpan, belanja, dan meal plan dikembalikan ke awal.', resetAll, 'Reset')} />
      <AppButton title="Log out" variant="danger" icon="log-out-outline" style={{ marginTop: 10 }} onPress={() => confirmDialog('Keluar', 'Yakin ingin keluar dari akun?', signOut, 'Keluar')} />
      <Text style={{ textAlign: 'center', color: colors.muted, fontSize: 12, marginTop: 20 }}>Fitmeal v1.0.0 · UTS Pemrograman Mobile</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', borderRadius: radius.lg, overflow: 'hidden' },
  row: { flexDirection: 'row', alignItems: 'center', padding: 16 },
});

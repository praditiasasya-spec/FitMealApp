import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import AppButton from '../../components/AppButton';
import { colors } from '../../theme';

const FEATURES = [
  ['🍃', 'Pilih resep sesuai mood'],
  ['📅', 'Meal plan mingguan + nutrisi'],
  ['🛒', 'Daftar belanja & pantry otomatis'],
];

export default function OnboardingScreen({ navigation }) {
  return (
    <LinearGradient colors={[colors.primaryDark, colors.olive]} style={{ flex: 1 }}>
      <SafeAreaView style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 }}>
        <View style={{ width: '100%', maxWidth: 440 }}>
          <Text style={{ fontSize: 64, textAlign: 'center' }}>🥗</Text>
          <Text style={styles.title}>Fitmeal</Text>
          <Text style={styles.sub}>Eat well, be well. Masak apa hari ini? Biar mood-mu yang memilih.</Text>
          <View style={{ marginVertical: 28 }}>
            {FEATURES.map(([e, t]) => (
              <View key={t} style={styles.feature}>
                <Text style={{ fontSize: 22 }}>{e}</Text>
                <Text style={styles.featureText}>{t}</Text>
              </View>
            ))}
          </View>
          <AppButton title="Mulai sekarang" variant="accent" onPress={() => navigation.navigate('Register')} />
          <AppButton title="Saya sudah punya akun" variant="ghost" style={{ marginTop: 10 }} onPress={() => navigation.navigate('Login')} />
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 38, fontWeight: '800', color: '#fff', textAlign: 'center', marginTop: 8 },
  sub: { fontSize: 15, color: 'rgba(255,255,255,0.85)', textAlign: 'center', marginTop: 10, lineHeight: 22 },
  feature: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.12)', padding: 14, borderRadius: 16, marginBottom: 10 },
  featureText: { color: '#fff', fontSize: 15, fontWeight: '600', marginLeft: 12 },
});

import { useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from 'react-native';
import { Image } from 'expo-image';
import { router } from 'expo-router';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useAuth } from '@/hooks/use-auth';

export default function LoginScreen() {
  const { width } = useWindowDimensions();
  const isWide = width >= 768;

  const { login, isLoading } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    try {
      await login(email, password);
      router.replace('/');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Gagal masuk. Silakan coba lagi.';
      Alert.alert('Login Gagal', message);
    }
  };

  const handleForgotPassword = () => {
    Alert.alert('Lupa Kata Sandi', 'Fitur reset kata sandi akan segera tersedia.');
  };

  const handleSocialLogin = (provider: string) => {
    Alert.alert('Login Sosial', `Login dengan ${provider} belum tersedia pada tahap ini.`);
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <ThemedView style={[styles.container, { flexDirection: isWide ? 'row' : 'column' }]}>
        {/* BAGIAN KIRI: Hero / Branding */}
        <View style={[styles.leftSection, isWide ? { paddingRight: 40 } : { marginBottom: 24 }]}>
          <ThemedText type="title" style={styles.brandTitle}>
            FitMeal 🥗
          </ThemedText>
          <ThemedText style={styles.brandSubtitle}>
            Pola Makan Sehat, Hidup Lebih Fresh
          </ThemedText>

          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600' }}
            style={styles.heroImage}
            contentFit="cover"
          />
        </View>

        {/* BAGIAN KANAN: Form Card */}
        <View style={[styles.rightSection, { width: '100%' }]}>
          <ThemedView style={styles.card}>
            <ThemedText type="subtitle" style={styles.cardTitle}>
              Selamat Datang Kembali!
            </ThemedText>

            <View style={styles.inputGroup}>
              <ThemedText style={styles.label}>Alamat Email</ThemedText>
              <TextInput
                style={styles.input}
                placeholder="masukkan email anda"
                placeholderTextColor="#94A3B8"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            <View style={styles.inputGroup}>
              <ThemedText style={styles.label}>Kata Sandi</ThemedText>
              <TextInput
                style={styles.input}
                placeholder="masukkan kata sandi"
                placeholderTextColor="#94A3B8"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
              />
            </View>

            <TouchableOpacity style={styles.forgotPassBtn} onPress={handleForgotPassword}>
              <ThemedText style={styles.forgotPassText}>Lupa Kata Sandi?</ThemedText>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.button, isLoading && styles.buttonDisabled]}
              onPress={handleLogin}
              disabled={isLoading}
            >
              <ThemedText style={styles.buttonText}>
                {isLoading ? 'Memproses...' : 'Masuk ke FitMeal'}
              </ThemedText>
            </TouchableOpacity>

            <View style={styles.dividerContainer}>
              <View style={styles.dividerLine} />
              <ThemedText style={styles.dividerText}>Atau masuk dengan</ThemedText>
              <View style={styles.dividerLine} />
            </View>

            {/* Social Buttons */}
            <View style={styles.socialRow}>
              <TouchableOpacity
                style={styles.socialBtn}
                onPress={() => handleSocialLogin('Google')}
              >
                <ThemedText style={styles.socialIcon}>G</ThemedText>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.socialBtn}
                onPress={() => handleSocialLogin('Facebook')}
              >
                <ThemedText style={styles.socialIcon}>f</ThemedText>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.socialBtn}
                onPress={() => handleSocialLogin('Apple')}
              >
                <ThemedText style={styles.socialIcon}></ThemedText>
              </TouchableOpacity>
            </View>
          </ThemedView>
        </View>
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
  },
  container: {
    flex: 1,
    minHeight: '100%',
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  leftSection: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandTitle: {
    fontSize: 40,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  brandSubtitle: {
    fontSize: 16,
    opacity: 0.75,
    marginBottom: 24,
    textAlign: 'center',
  },
  heroImage: {
    width: 240,
    height: 240,
    borderRadius: 120,
  },
  rightSection: {
    flex: 1,
    maxWidth: 480,
    justifyContent: 'center',
  },
  card: {
    borderRadius: 24,
    padding: 28,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 5,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  cardTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 24,
    textAlign: 'center',
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 6,
  },
  input: {
    backgroundColor: '#F0F9FF',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#BAE6FD',
    color: '#0F172A',
    fontSize: 14,
  },
  forgotPassBtn: {
    alignSelf: 'flex-end',
    marginBottom: 20,
  },
  forgotPassText: {
    color: '#2563EB',
    fontSize: 13,
    fontWeight: '600',
  },
  button: {
    backgroundColor: '#0284C7',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 24,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E2E8F0',
  },
  dividerText: {
    marginHorizontal: 12,
    opacity: 0.6,
    fontSize: 12,
  },
  socialRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
  },
  socialBtn: {
    width: 48,
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  socialIcon: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});

import React, { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import AuthLayout from '../../components/AuthLayout';
import AppInput from '../../components/AppInput';
import AppButton from '../../components/AppButton';
import { useAuth } from '../../context/AuthContext';
import { isEmail } from '../../utils/validators';
import { notify } from '../../utils/dialog';
import { colors } from '../../theme';

export default function LoginScreen({ navigation, route }) {
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const notice = route.params?.notice;

  const submit = async () => {
    const e = {};
    if (!isEmail(email)) e.email = 'Format email tidak valid';
    if (!password) e.password = 'Password wajib diisi';
    setErrors(e);
    if (Object.keys(e).length) return;
    try {
      setLoading(true);
      await signIn(email, password);
    } catch (err) {
      setErrors({ form: err.message });
      setLoading(false);
    }
  };

  return (
    <AuthLayout title="Welcome back" subtitle="Masuk untuk melanjutkan meal plan dan resep favoritmu." onBack={() => (navigation.canGoBack() ? navigation.goBack() : navigation.navigate('Onboarding'))}>
      {notice ? <Text style={{ color: colors.success, backgroundColor: '#E8F6EC', padding: 10, borderRadius: 10, marginBottom: 14, fontSize: 13 }}>{notice}</Text> : null}
      {errors.form ? <Text style={{ color: colors.danger, backgroundColor: '#FDECEC', padding: 10, borderRadius: 10, marginBottom: 14, fontSize: 13 }}>{errors.form}</Text> : null}
      <AppInput label="Email" icon="mail-outline" placeholder="nama@email.com" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" error={errors.email} />
      <AppInput label="Password" icon="lock-closed-outline" placeholder="Password kamu" value={password} onChangeText={setPassword} secure error={errors.password} onSubmitEditing={submit} />
      <Pressable onPress={() => navigation.navigate('ForgotPassword')} style={{ alignSelf: 'flex-end', marginBottom: 18 }}>
        <Text style={{ color: colors.olive, fontWeight: '700', fontSize: 13 }}>Lupa password?</Text>
      </Pressable>
      <AppButton title="Masuk" onPress={submit} loading={loading} />
      <View style={{ flexDirection: 'row', alignItems: 'center', marginVertical: 18 }}>
        <View style={{ flex: 1, height: 1, backgroundColor: colors.border }} />
        <Text style={{ marginHorizontal: 10, color: colors.muted, fontSize: 12 }}>atau</Text>
        <View style={{ flex: 1, height: 1, backgroundColor: colors.border }} />
      </View>
      <AppButton title="Lanjut dengan Google" variant="outline" icon="logo-google" onPress={() => notify('Segera hadir', 'Login Google akan ditambahkan pada tahap UAS (OAuth).')} />
      <Pressable onPress={() => navigation.navigate('Register')} style={{ marginTop: 18, alignItems: 'center' }}>
        <Text style={{ color: colors.muted }}>Belum punya akun? <Text style={{ color: colors.primary, fontWeight: '800' }}>Daftar</Text></Text>
      </Pressable>
      <View style={{ marginTop: 18, padding: 12, backgroundColor: colors.cream, borderRadius: 12 }}>
        <Text style={{ fontSize: 12, color: colors.muted }}>Akun demo: demo@moodkitchen.app / Demo1234</Text>
      </View>
    </AuthLayout>
  );
}

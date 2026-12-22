import React, { useState } from 'react';
import { Text, Pressable, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AuthLayout from '../../components/AuthLayout';
import AppInput from '../../components/AppInput';
import AppButton from '../../components/AppButton';
import SecurityMeter from '../../components/SecurityMeter';
import { useAuth } from '../../context/AuthContext';
import { isEmail, validatePassword } from '../../utils/validators';
import { colors } from '../../theme';

export default function RegisterScreen({ navigation }) {
  const { signUp } = useAuth();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [agree, setAgree] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async () => {
    const e = {};
    if (form.name.trim().length < 2) e.name = 'Nama minimal 2 karakter';
    if (!isEmail(form.email)) e.email = 'Format email tidak valid';
    const pw = validatePassword(form.password);
    if (pw) e.password = pw;
    if (form.confirm !== form.password) e.confirm = 'Konfirmasi password tidak sama';
    if (!agree) e.agree = 'Setujui syarat & ketentuan';
    setErrors(e);
    if (Object.keys(e).length) return;
    try {
      setLoading(true);
      await signUp(form.name, form.email, form.password);
    } catch (err) {
      setErrors({ form: err.message });
      setLoading(false);
    }
  };

  return (
    <AuthLayout title="Create account" subtitle="Daftar gratis dan mulai rencanakan menu mingguanmu." onBack={() => (navigation.canGoBack() ? navigation.goBack() : navigation.navigate('Onboarding'))}>
      {errors.form ? <Text style={{ color: colors.danger, backgroundColor: '#FDECEC', padding: 10, borderRadius: 10, marginBottom: 14, fontSize: 13 }}>{errors.form}</Text> : null}
      <AppInput label="Nama lengkap" icon="person-outline" placeholder="Nama kamu" value={form.name} onChangeText={set('name')} error={errors.name} />
      <AppInput label="Email" icon="mail-outline" placeholder="nama@email.com" value={form.email} onChangeText={set('email')} autoCapitalize="none" keyboardType="email-address" error={errors.email} />
      <AppInput label="Password" icon="lock-closed-outline" placeholder="Minimal 8 karakter" value={form.password} onChangeText={set('password')} secure error={errors.password} style={{ marginBottom: 8 }} />
      <SecurityMeter password={form.password} />
      <AppInput label="Konfirmasi password" icon="shield-checkmark-outline" placeholder="Ulangi password" value={form.confirm} onChangeText={set('confirm')} secure error={errors.confirm} />
      <Pressable onPress={() => setAgree((a) => !a)} style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 6 }}>
        <Ionicons name={agree ? 'checkbox' : 'square-outline'} size={22} color={agree ? colors.primary : colors.muted} />
        <Text style={{ marginLeft: 8, color: colors.text, fontSize: 13, flex: 1 }}>Saya setuju dengan syarat & ketentuan</Text>
      </Pressable>
      {errors.agree ? <Text style={{ color: colors.danger, fontSize: 12, marginBottom: 8 }}>{errors.agree}</Text> : null}
      <AppButton title="Daftar" onPress={submit} loading={loading} style={{ marginTop: 12 }} />
      <Pressable onPress={() => navigation.navigate('Login')} style={{ marginTop: 18, alignItems: 'center' }}>
        <Text style={{ color: colors.muted }}>Sudah punya akun? <Text style={{ color: colors.primary, fontWeight: '800' }}>Masuk</Text></Text>
      </Pressable>
    </AuthLayout>
  );
}

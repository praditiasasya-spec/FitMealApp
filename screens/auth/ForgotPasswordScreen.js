import React, { useState } from 'react';
import { Text } from 'react-native';
import AuthLayout from '../../components/AuthLayout';
import AppInput from '../../components/AppInput';
import AppButton from '../../components/AppButton';
import { useAuth, DEMO_CODE } from '../../context/AuthContext';
import { isEmail } from '../../utils/validators';
import { notify } from '../../utils/dialog';
import { colors } from '../../theme';

export default function ForgotPasswordScreen({ navigation }) {
  const { requestReset } = useAuth();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (!isEmail(email)) return setError('Format email tidak valid');
    try {
      setLoading(true);
      setError('');
      await requestReset(email);
      notify('Kode terkirim', `Mode demo: gunakan kode ${DEMO_CODE}`);
      navigation.navigate('VerifyCode');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout title="Forgot password?" subtitle="Masukkan email akunmu. Kami akan mengirim kode verifikasi 6 digit." onBack={() => navigation.goBack()}>
      <AppInput label="Email" icon="mail-outline" placeholder="nama@email.com" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" error={error} />
      <AppButton title="Kirim kode" onPress={submit} loading={loading} />
      <Text style={{ textAlign: 'center', color: colors.muted, fontSize: 12, marginTop: 16 }}>Ingat password? Kembali ke halaman login.</Text>
      <AppButton title="Kembali ke login" variant="ghost" onPress={() => navigation.navigate('Login')} style={{ marginTop: 4 }} />
    </AuthLayout>
  );
}

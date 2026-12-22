import React, { useState } from 'react';
import AuthLayout from '../../components/AuthLayout';
import AppInput from '../../components/AppInput';
import AppButton from '../../components/AppButton';
import SecurityMeter from '../../components/SecurityMeter';
import { useAuth } from '../../context/AuthContext';
import { validatePassword } from '../../utils/validators';

export default function ResetPasswordScreen({ navigation }) {
  const { resetPassword } = useAuth();
  const [pw, setPw] = useState('');
  const [confirm, setConfirm] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    const e = {};
    const v = validatePassword(pw);
    if (v) e.pw = v;
    if (confirm !== pw) e.confirm = 'Konfirmasi password tidak sama';
    setErrors(e);
    if (Object.keys(e).length) return;
    try {
      setLoading(true);
      await resetPassword(pw);
      navigation.navigate('Login', { notice: 'Password berhasil diubah. Silakan masuk dengan password baru.' });
    } catch (err) {
      setErrors({ confirm: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout title="Password baru" subtitle="Buat password baru yang kuat untuk akunmu." onBack={() => navigation.goBack()}>
      <AppInput label="Password baru" icon="lock-closed-outline" value={pw} onChangeText={setPw} secure error={errors.pw} style={{ marginBottom: 8 }} />
      <SecurityMeter password={pw} />
      <AppInput label="Konfirmasi password" icon="shield-checkmark-outline" value={confirm} onChangeText={setConfirm} secure error={errors.confirm} />
      <AppButton title="Simpan password" onPress={submit} loading={loading} />
    </AuthLayout>
  );
}

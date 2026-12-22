import React, { useEffect, useRef, useState } from 'react';
import { View, Text, TextInput, Pressable } from 'react-native';
import AuthLayout from '../../components/AuthLayout';
import AppButton from '../../components/AppButton';
import { useAuth, DEMO_CODE } from '../../context/AuthContext';
import { notify } from '../../utils/dialog';
import { colors } from '../../theme';

export default function VerifyCodeScreen({ navigation }) {
  const { verifyCode, pendingEmail } = useAuth();
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [timer, setTimer] = useState(30);
  const input = useRef(null);

  useEffect(() => {
    if (timer <= 0) return;
    const t = setTimeout(() => setTimer((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [timer]);

  const submit = async () => {
    if (code.length !== 6) return setError('Masukkan 6 digit kode');
    try {
      setLoading(true);
      setError('');
      await verifyCode(code);
      navigation.navigate('ResetPassword');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout title="Verifikasi kode" subtitle={`Kode 6 digit dikirim ke ${pendingEmail || 'emailmu'}.`} onBack={() => navigation.goBack()}>
      <Pressable onPress={() => input.current?.focus()} style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <View key={i} style={{ width: 46, height: 56, borderRadius: 12, borderWidth: 1.5, borderColor: error ? colors.danger : code.length === i ? colors.primary : colors.border, alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff' }}>
            <Text style={{ fontSize: 22, fontWeight: '800', color: colors.text }}>{code[i] || ''}</Text>
          </View>
        ))}
      </Pressable>
      <TextInput ref={input} value={code} onChangeText={(t) => setCode(t.replace(/\D/g, '').slice(0, 6))} keyboardType="number-pad" maxLength={6} autoFocus style={{ position: 'absolute', opacity: 0, height: 1, width: 1 }} />
      {error ? <Text style={{ color: colors.danger, fontSize: 12, marginBottom: 8 }}>{error}</Text> : null}
      <Text style={{ color: colors.muted, fontSize: 12, marginBottom: 16 }}>Mode demo: kode = {DEMO_CODE}</Text>
      <AppButton title="Verifikasi" onPress={submit} loading={loading} />
      <AppButton
        title={timer > 0 ? `Kirim ulang dalam ${timer}s` : 'Kirim ulang kode'}
        variant="ghost" disabled={timer > 0} style={{ marginTop: 6 }}
        onPress={() => { setTimer(30); notify('Kode dikirim ulang', `Mode demo: gunakan kode ${DEMO_CODE}`); }}
      />
    </AuthLayout>
  );
}

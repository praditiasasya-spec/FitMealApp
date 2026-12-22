import React, { useState } from 'react';
import { View, Text } from 'react-native';
import Screen from '../components/Screen';
import ScreenHeader from '../components/ScreenHeader';
import AppInput from '../components/AppInput';
import AppButton from '../components/AppButton';
import { useAuth } from '../context/AuthContext';
import { notify } from '../utils/dialog';
import { initials } from '../utils/format';
import { colors } from '../theme';

export default function EditProfileScreen({ navigation }) {
  const { user, updateProfile } = useAuth();
  const [name, setName] = useState(user.name);
  const [bio, setBio] = useState(user.bio || '');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const save = async () => {
    if (name.trim().length < 2) return setError('Nama minimal 2 karakter');
    setLoading(true);
    await updateProfile({ name: name.trim(), bio: bio.trim() });
    setLoading(false);
    notify('Tersimpan', 'Profil berhasil diperbarui.');
    navigation.goBack();
  };

  return (
    <Screen maxWidth={560}>
      <ScreenHeader title="Edit profile" onBack={() => navigation.goBack()} />
      <View style={{ alignItems: 'center', marginVertical: 18 }}>
        <View style={{ width: 90, height: 90, borderRadius: 45, backgroundColor: colors.sageLight, alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ fontSize: 30, fontWeight: '800', color: colors.primary }}>{initials(name)}</Text>
        </View>
      </View>
      <AppInput label="Nama" icon="person-outline" value={name} onChangeText={setName} error={error} />
      <AppInput label="Email" icon="mail-outline" value={user.email} editable={false} style={{ opacity: 0.6 }} />
      <AppInput label="Bio" icon="chatbubble-ellipses-outline" value={bio} onChangeText={setBio} placeholder="Ceritakan gaya masakmu" />
      <AppButton title="Save changes" onPress={save} loading={loading} style={{ marginTop: 8 }} />
    </Screen>
  );
}

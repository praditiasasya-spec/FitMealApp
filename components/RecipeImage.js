import React, { useState } from 'react';
import { Image, View, Text } from 'react-native';
import { colors } from '../theme';

// Gambar dengan fallback emoji jika tidak ada foto / URL gagal dimuat / offline
export default function RecipeImage({ recipe, style, resizeMode = 'cover' }) {
  const [failed, setFailed] = useState(false);
  if (failed || !recipe.image) {
    return (
      <View style={[{ backgroundColor: colors.sageLight, alignItems: 'center', justifyContent: 'center' }, style]}>
        <Text style={{ fontSize: 56 }}>{recipe.emoji}</Text>
        {recipe.origin ? <Text style={{ fontSize: 11, fontWeight: '700', color: colors.primary, marginTop: 4 }} numberOfLines={1}>📍 {recipe.origin}</Text> : null}
      </View>
    );
  }
  return <Image source={{ uri: recipe.image }} style={style} resizeMode={resizeMode} onError={() => setFailed(true)} />;
}

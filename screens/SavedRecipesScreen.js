import React from 'react';
import { View } from 'react-native';
import Screen from '../components/Screen';
import ScreenHeader from '../components/ScreenHeader';
import RecipeCard from '../components/RecipeCard';
import EmptyState from '../components/EmptyState';
import { useApp } from '../context/AppContext';
import useResponsive from '../hooks/useResponsive';
import { byId } from '../data/recipes';

export default function SavedRecipesScreen({ navigation }) {
  const { saved } = useApp();
  const { columns, contentWidth, cardWidth } = useResponsive();
  const list = saved.map(byId).filter(Boolean);
  return (
    <Screen>
      <ScreenHeader title="Saved recipes" subtitle={`${list.length} resep`} onBack={() => navigation.goBack()} />
      {list.length ? (
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
          {list.map((r) => (
            <RecipeCard key={r.id} recipe={r} width={cardWidth(columns, 12, contentWidth)} onPress={() => navigation.navigate('RecipeDetail', { id: r.id })} />
          ))}
        </View>
      ) : (
        <EmptyState emoji="💚" title="Belum ada resep tersimpan" message="Ketuk ikon hati pada resep untuk menyimpannya di sini." actionTitle="Jelajahi resep" onAction={() => navigation.navigate('MainTabs', { screen: 'Recipes' })} />
      )}
    </Screen>
  );
}

import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme';
import useResponsive from '../hooks/useResponsive';

import HomeScreen from '../screens/HomeScreen';
import MealPlanScreen from '../screens/MealPlanScreen';
import RecipesScreen from '../screens/RecipesScreen';
import StoresScreen from '../screens/StoresScreen';
import ArticlesScreen from '../screens/ArticlesScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();

const ICONS = {
  Home: ['home', 'home-outline'],
  Planner: ['calendar', 'calendar-outline'],
  Recipes: ['restaurant', 'restaurant-outline'],
  Map: ['map', 'map-outline'],
  Articles: ['newspaper', 'newspaper-outline'],
  Profile: ['person', 'person-outline'],
};

export default function MainTabs() {
  const { isDesktop } = useResponsive();
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: '#8B938D',
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
        // Web/desktop lebar: tab bar pindah ke samping kiri agar tidak stretched
        tabBarPosition: isDesktop ? 'left' : 'bottom',
        tabBarVariant: isDesktop ? 'material' : 'uikit',
        tabBarStyle: { backgroundColor: '#fff', borderColor: colors.border },
        tabBarIcon: ({ focused, color, size }) => (
          <Ionicons name={ICONS[route.name][focused ? 0 : 1]} size={size} color={color} />
        ),
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Recipes" component={RecipesScreen} options={{ title: 'Resep' }} />
      <Tab.Screen name="Map" component={StoresScreen} options={{ title: 'Peta' }} />
      <Tab.Screen name="Articles" component={ArticlesScreen} options={{ title: 'Artikel' }} />
      <Tab.Screen name="Planner" component={MealPlanScreen} options={{ title: 'Meal Plan' }} />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ title: 'Profil' }} />
    </Tab.Navigator>
  );
}

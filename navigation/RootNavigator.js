import React from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { colors } from '../theme';
import MainTabs from './MainTabs';

import OnboardingScreen from '../screens/auth/OnboardingScreen';
import LoginScreen from '../screens/auth/LoginScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';
import ForgotPasswordScreen from '../screens/auth/ForgotPasswordScreen';
import VerifyCodeScreen from '../screens/auth/VerifyCodeScreen';
import ResetPasswordScreen from '../screens/auth/ResetPasswordScreen';

import RecipeDetailScreen from '../screens/RecipeDetailScreen';
import CookModeScreen from '../screens/CookModeScreen';
import SwapMealScreen from '../screens/SwapMealScreen';
import PantryScreen from '../screens/PantryScreen';
import SavedRecipesScreen from '../screens/SavedRecipesScreen';
import EditProfileScreen from '../screens/EditProfileScreen';
import SettingsScreen from '../screens/SettingsScreen';
import ShoppingListScreen from '../screens/ShoppingListScreen';
import LocationSetupScreen from '../screens/LocationSetupScreen';
import ArticleDetailScreen from '../screens/ArticleDetailScreen';

const Stack = createNativeStackNavigator();

function Splash() {
  return (
    <View style={{ flex: 1, backgroundColor: colors.primaryDark, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ fontSize: 56 }}>🥗</Text>
      <Text style={{ color: '#fff', fontSize: 28, fontWeight: '800', marginTop: 8 }}>Fitmeal</Text>
      <ActivityIndicator color="#fff" style={{ marginTop: 24 }} />
    </View>
  );
}

export default function RootNavigator() {
  const { token, loading } = useAuth();
  const { ready, location } = useApp();
  if (loading || (token && !ready)) return <Splash />;

  return (
    <Stack.Navigator screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.bg } }}>
      {token && !location ? (
        // GERBANG LOKASI: setelah login/daftar, pengguna wajib mengatur lokasi + tingkat akurasi dulu.
        <Stack.Screen name="LocationGate" component={LocationSetupScreen} />
      ) : token ? (
        <>
          <Stack.Screen name="MainTabs" component={MainTabs} />
          <Stack.Screen name="RecipeDetail" component={RecipeDetailScreen} />
          <Stack.Screen name="CookMode" component={CookModeScreen} options={{ presentation: 'fullScreenModal' }} />
          <Stack.Screen name="SwapMeal" component={SwapMealScreen} />
          <Stack.Screen name="Pantry" component={PantryScreen} />
          <Stack.Screen name="Shopping" component={ShoppingListScreen} />
          <Stack.Screen name="SavedRecipes" component={SavedRecipesScreen} />
          <Stack.Screen name="EditProfile" component={EditProfileScreen} />
          <Stack.Screen name="Settings" component={SettingsScreen} />
          <Stack.Screen name="ArticleDetail" component={ArticleDetailScreen} />
          <Stack.Screen name="LocationSetup" component={LocationSetupScreen} initialParams={{ editing: true }} />
        </>
      ) : (
        <>
          <Stack.Screen name="Onboarding" component={OnboardingScreen} />
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="Register" component={RegisterScreen} />
          <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
          <Stack.Screen name="VerifyCode" component={VerifyCodeScreen} />
          <Stack.Screen name="ResetPassword" component={ResetPasswordScreen} />
        </>
      )}
    </Stack.Navigator>
  );
}

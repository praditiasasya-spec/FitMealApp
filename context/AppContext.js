import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { buildPlan, initialPantry, initialShopping } from '../data/recipes';

const KEY = 'mk_app_state_v1';
const uid = () => Math.random().toString(36).slice(2, 9);

const initialState = {
  saved: ['berry-yogurt-parfait', 'ginger-noodle-bowl', 'quinoa-salad'],
  shopping: initialShopping,
  pantry: initialPantry,
  plan: buildPlan(1),
  done: {},
  mood: 'calm',
  water: { date: '', ml: 0 },
  waterTarget: 2000,
  location: null,
  lastLocation: null, // lokasi terakhir sebelum logout, ditawarkan lagi saat login berikutnya
  settings: { notifications: true, metric: true, reminders: false },
};

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [state, setState] = useState(initialState);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((raw) => raw && setState((s) => ({ ...s, ...JSON.parse(raw) })))
      .catch(() => {})
      .finally(() => setReady(true));
  }, []);

  useEffect(() => {
    if (ready) AsyncStorage.setItem(KEY, JSON.stringify(state)).catch(() => {});
  }, [state, ready]);

  const api = useMemo(
    () => ({
      ...state,
      ready,
      setMood: (mood) => setState((s) => ({ ...s, mood })),
      setLocation: (location) => setState((s) => ({ ...s, location })),
      // keepAsLast=true: simpan lokasi sekarang sebagai 'lokasi terakhir' (dipakai saat logout)
      clearLocation: (keepAsLast = false) => setState((s) => ({ ...s, location: null, lastLocation: keepAsLast && s.location ? s.location : s.lastLocation })),
      toggleSaved: (id) =>
        setState((s) => ({ ...s, saved: s.saved.includes(id) ? s.saved.filter((x) => x !== id) : [...s.saved, id] })),

      // ---- shopping
      addShopping: (name, qty = '1') =>
        setState((s) => ({ ...s, shopping: [{ id: uid(), name: name.trim(), qty, done: false }, ...s.shopping] })),
      addIngredients: (items) => {
        const existing = new Set(state.shopping.map((i) => i.name.toLowerCase()));
        const map = new Map();
        items.forEach((i) => !existing.has(i.name.toLowerCase()) && map.set(i.name.toLowerCase(), i));
        const fresh = [...map.values()];
        setState((s) => ({ ...s, shopping: [...s.shopping, ...fresh.map((i) => ({ id: uid(), name: i.name, qty: i.qty, done: false }))] }));
        return fresh.length;
      },
      toggleShopping: (id) =>
        setState((s) => ({ ...s, shopping: s.shopping.map((i) => (i.id === id ? { ...i, done: !i.done } : i)) })),
      removeShopping: (id) => setState((s) => ({ ...s, shopping: s.shopping.filter((i) => i.id !== id) })),
      clearDone: () => setState((s) => ({ ...s, shopping: s.shopping.filter((i) => !i.done) })),

      // ---- pantry
      addPantry: (name, emoji = '🥫', qty = '1') =>
        setState((s) => ({ ...s, pantry: [...s.pantry, { id: uid(), name: name.trim(), emoji, qty }] })),
      removePantry: (id) => setState((s) => ({ ...s, pantry: s.pantry.filter((i) => i.id !== id) })),
      togglePantryName: (name, emoji) =>
        setState((s) => {
          const has = s.pantry.find((p) => p.name.toLowerCase() === name.toLowerCase());
          return {
            ...s,
            pantry: has ? s.pantry.filter((p) => p.id !== has.id) : [...s.pantry, { id: uid(), name, emoji, qty: '1' }],
          };
        }),

      // ---- hidrasi (otomatis mulai dari 0 di hari baru)
      addWater: (ml) =>
        setState((s) => {
          const date = new Date().toDateString();
          const now = s.water.date === date ? s.water.ml : 0;
          return { ...s, water: { date, ml: Math.max(0, now + ml) } };
        }),
      setWaterTarget: (waterTarget) => setState((s) => ({ ...s, waterTarget })),

      // ---- meal plan
      swapMeal: (day, slot, recipeId) =>
        setState((s) => ({ ...s, plan: s.plan.map((d, i) => (i === day ? { ...d, [slot]: recipeId } : d)) })),
      toggleDone: (key) => setState((s) => ({ ...s, done: { ...s.done, [key]: !s.done[key] } })),
      generatePlan: () => setState((s) => ({ ...s, plan: buildPlan(Math.floor(Math.random() * 6)), done: {} })),

      setSetting: (key, value) => setState((s) => ({ ...s, settings: { ...s.settings, [key]: value } })),
      resetAll: () => setState(initialState),
    }),
    [state, ready]
  );

  return <AppContext.Provider value={api}>{children}</AppContext.Provider>;
}

export const useApp = () => useContext(AppContext);

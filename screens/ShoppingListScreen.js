import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Screen from '../components/Screen';
import ScreenHeader from '../components/ScreenHeader';
import AppButton from '../components/AppButton';
import EmptyState from '../components/EmptyState';
import { useApp } from '../context/AppContext';
import { colors, radius, shadow } from '../theme';

export default function ShoppingListScreen({ navigation }) {
  const { shopping, addShopping, toggleShopping, removeShopping, clearDone, pantry } = useApp();
  const [name, setName] = useState('');
  const [qty, setQty] = useState('');
  const doneCount = shopping.filter((i) => i.done).length;
  const pct = shopping.length ? (doneCount / shopping.length) * 100 : 0;

  const add = () => { if (!name.trim()) return; addShopping(name, qty.trim() || '1'); setName(''); setQty(''); };
  const todo = shopping.filter((i) => !i.done);
  const done = shopping.filter((i) => i.done);

  const Row = ({ item }) => (
    <View style={[styles.row, shadow]}>
      <Pressable onPress={() => toggleShopping(item.id)} style={[styles.check, item.done && { backgroundColor: colors.success, borderColor: colors.success }]}>
        {item.done ? <Ionicons name="checkmark" size={16} color="#fff" /> : null}
      </Pressable>
      <View style={{ flex: 1, marginLeft: 12 }}>
        <Text style={[styles.name, item.done && { textDecorationLine: 'line-through', color: colors.muted }]}>{item.name}</Text>
        <Text style={{ fontSize: 12, color: colors.muted }}>{item.qty}</Text>
      </View>
      <Pressable onPress={() => removeShopping(item.id)} hitSlop={8}><Ionicons name="trash-outline" size={20} color={colors.danger} /></Pressable>
    </View>
  );

  return (
    <Screen maxWidth={760}>
      <ScreenHeader title="Shopping list" onBack={navigation.canGoBack() ? () => navigation.goBack() : undefined} />
      <View style={[styles.card, shadow]}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Text style={{ fontWeight: '800', color: colors.text }}>{doneCount} of {shopping.length} items bought</Text>
          <Text style={{ color: colors.muted }}>{Math.round(pct)}%</Text>
        </View>
        <View style={styles.bar}><View style={[styles.fill, { width: `${pct}%` }]} /></View>
      </View>

      <View style={{ flexDirection: 'row', gap: 8, marginTop: 14 }}>
        <TextInput value={name} onChangeText={setName} onSubmitEditing={add} placeholder="Add item…" placeholderTextColor="#A5ADA6" style={[styles.input, { flex: 2, outlineStyle: 'none' }]} />
        <TextInput value={qty} onChangeText={setQty} onSubmitEditing={add} placeholder="Qty" placeholderTextColor="#A5ADA6" style={[styles.input, { flex: 1, outlineStyle: 'none' }]} />
        <Pressable onPress={add} style={styles.addBtn}><Ionicons name="add" size={26} color="#fff" /></Pressable>
      </View>

      <Pressable style={[styles.pantryCard, shadow]} onPress={() => navigation.navigate('Pantry')}>
        <Text style={{ fontSize: 30 }}>🧺</Text>
        <View style={{ flex: 1, marginLeft: 12 }}>
          <Text style={{ fontWeight: '800', color: colors.text, fontSize: 16 }}>My pantry</Text>
          <Text style={{ color: colors.muted, fontSize: 12 }}>{pantry.length} bahan tersimpan di dapur</Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color={colors.muted} />
      </Pressable>

      <Pressable style={[styles.pantryCard, shadow, { marginTop: 10 }]} onPress={() => navigation.navigate('MainTabs', { screen: 'Map' })}>
        <Text style={{ fontSize: 30 }}>📍</Text>
        <View style={{ flex: 1, marginLeft: 12 }}>
          <Text style={{ fontWeight: '800', color: colors.text, fontSize: 16 }}>Toko terdekat</Text>
          <Text style={{ color: colors.muted, fontSize: 12 }}>Cari toko untuk bahan belanjamu di peta</Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color={colors.muted} />
      </Pressable>

      {shopping.length === 0 ? (
        <EmptyState emoji="🛒" title="Daftar belanja kosong" message="Tambahkan bahan dari halaman resep atau ketik manual di atas." />
      ) : null}

      {todo.length ? <Text style={styles.section}>To buy</Text> : null}
      {todo.map((i) => <Row key={i.id} item={i} />)}
      {done.length ? (
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 }}>
          <Text style={styles.section}>Bought</Text>
          <AppButton title="Clear bought" variant="ghost" small onPress={clearDone} />
        </View>
      ) : null}
      {done.map((i) => <Row key={i.id} item={i} />)}
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 30, fontWeight: '800', color: colors.text, marginTop: 14, marginBottom: 12 },
  card: { backgroundColor: '#fff', borderRadius: radius.lg, padding: 16 },
  bar: { height: 8, borderRadius: 4, backgroundColor: '#ECECE6', marginTop: 10, overflow: 'hidden' },
  fill: { height: '100%', backgroundColor: colors.success },
  input: { height: 48, borderRadius: radius.md, borderWidth: 1.5, borderColor: colors.border, backgroundColor: '#fff', paddingHorizontal: 14, fontSize: 15, color: colors.text },
  addBtn: { width: 48, height: 48, borderRadius: 24, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  pantryCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: radius.lg, padding: 14, marginTop: 14 },
  section: { fontSize: 16, fontWeight: '800', color: colors.text, marginTop: 18, marginBottom: 10 },
  row: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: radius.md, padding: 14, marginBottom: 10 },
  check: { width: 28, height: 28, borderRadius: 14, borderWidth: 1.5, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' },
  name: { fontSize: 15, fontWeight: '700', color: colors.text },
});

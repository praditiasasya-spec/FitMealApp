import React, { useEffect, useRef, useState } from 'react';
import { View, Text, Pressable, StyleSheet, Vibration } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Screen from '../components/Screen';
import AppButton from '../components/AppButton';
import { byId } from '../data/recipes';
import { mmss } from '../utils/format';
import { notify } from '../utils/dialog';
import { colors, radius, shadow } from '../theme';

export default function CookModeScreen({ navigation, route }) {
  const recipe = byId(route.params.id);
  const [idx, setIdx] = useState(0);
  const step = recipe.steps[idx];
  const [left, setLeft] = useState(step.minutes * 60);
  const [running, setRunning] = useState(false);
  const [showIng, setShowIng] = useState(false);
  const timer = useRef(null);
  const last = idx === recipe.steps.length - 1;

  useEffect(() => { setLeft(step.minutes * 60); setRunning(false); }, [idx]);

  useEffect(() => {
    if (!running) return;
    timer.current = setInterval(() => {
      setLeft((s) => {
        if (s <= 1) { clearInterval(timer.current); setRunning(false); Vibration.vibrate(400); return 0; }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(timer.current);
  }, [running]);

  const finish = () => { notify('Selamat makan! 🎉', `${recipe.title} selesai dimasak.`); navigation.goBack(); };

  return (
    <Screen maxWidth={640} edges={['top', 'bottom']} scroll={false}>
      <View style={styles.top}>
        <Pressable style={styles.close} onPress={() => navigation.goBack()}><Ionicons name="close" size={22} color={colors.text} /></Pressable>
        <View style={{ flex: 1, marginHorizontal: 14 }}>
          <Text style={{ fontWeight: '700', color: colors.text }} numberOfLines={1}>{recipe.title}</Text>
          <View style={styles.bar}><View style={[styles.fill, { width: `${((idx + 1) / recipe.steps.length) * 100}%` }]} /></View>
        </View>
        <Text style={{ color: colors.muted, fontWeight: '700' }}>{idx + 1}/{recipe.steps.length}</Text>
      </View>

      <View style={[styles.card, shadow]}>
        <View style={styles.num}><Text style={{ color: '#fff', fontSize: 22, fontWeight: '800' }}>{idx + 1}</Text></View>
        <Text style={styles.title}>{step.title}</Text>
        <Text style={styles.text}>{step.text}</Text>

        {step.minutes > 0 ? (
          <View style={styles.timer}>
            <Text style={styles.time}>{mmss(left)}</Text>
            <View style={{ flexDirection: 'row', gap: 10, marginTop: 10 }}>
              <AppButton small title={running ? 'Pause' : left === 0 ? 'Done' : 'Start timer'} icon={running ? 'pause' : 'play'} variant={running ? 'soft' : 'primary'} onPress={() => left > 0 && setRunning((r) => !r)} />
              <AppButton small title="Reset" variant="ghost" onPress={() => { setRunning(false); setLeft(step.minutes * 60); }} />
            </View>
          </View>
        ) : null}
      </View>

      <Pressable style={styles.ingToggle} onPress={() => setShowIng((s) => !s)}>
        <Text style={{ fontWeight: '700', color: colors.primary }}>Ingredients ({recipe.ingredients.length})</Text>
        <Ionicons name={showIng ? 'chevron-up' : 'chevron-down'} size={18} color={colors.primary} />
      </Pressable>
      {showIng ? (
        <View style={{ paddingHorizontal: 6 }}>
          {recipe.ingredients.map((i) => (
            <Text key={i.id} style={{ color: colors.text, marginVertical: 2 }}>• {i.name} — {i.qty} {i.unit}</Text>
          ))}
        </View>
      ) : null}

      <View style={{ flex: 1 }} />
      <View style={{ flexDirection: 'row', gap: 12, paddingVertical: 14 }}>
        <AppButton title="Back" variant="outline" disabled={idx === 0} style={{ flex: 1 }} onPress={() => setIdx((i) => i - 1)} />
        <AppButton title={last ? 'Finish' : 'Next step'} variant="accent" style={{ flex: 2 }} onPress={() => (last ? finish() : setIdx((i) => i + 1))} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  top: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12 },
  close: { width: 42, height: 42, borderRadius: 21, backgroundColor: '#fff', borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' },
  bar: { height: 6, borderRadius: 3, backgroundColor: '#E5E5DC', marginTop: 6, overflow: 'hidden' },
  fill: { height: '100%', backgroundColor: colors.accent },
  card: { backgroundColor: '#fff', borderRadius: radius.xl, padding: 24, marginTop: 10, alignItems: 'center' },
  num: { width: 56, height: 56, borderRadius: 28, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 24, fontWeight: '800', color: colors.text, marginTop: 14, textAlign: 'center' },
  text: { fontSize: 17, color: colors.text, lineHeight: 26, textAlign: 'center', marginTop: 10 },
  timer: { marginTop: 20, alignItems: 'center', backgroundColor: colors.cream, padding: 16, borderRadius: radius.lg, alignSelf: 'stretch' },
  time: { fontSize: 44, fontWeight: '800', color: colors.primaryDark, fontVariant: ['tabular-nums'] },
  ingToggle: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 14, marginTop: 14, backgroundColor: colors.chip, borderRadius: radius.md },
});

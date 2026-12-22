import React from 'react';
import { View, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, layout } from '../theme';

// Wrapper layar: safe-area + konten di tengah dengan max-width (anti-stretch di web/iPad)
export default function Screen({
  children, scroll = true, edges = ['top'], padded = true, maxWidth = layout.maxWidth,
  bg = colors.bg, contentStyle, footer, scrollRef,
}) {
  const inner = (
    <View style={[{ width: '100%', maxWidth, paddingHorizontal: padded ? layout.gutter : 0 }, !scroll && { flex: 1 }, contentStyle]}>
      {children}
    </View>
  );
  return (
    <SafeAreaView edges={edges} style={{ flex: 1, backgroundColor: bg }}>
      {scroll ? (
        <ScrollView ref={scrollRef} contentContainerStyle={{ alignItems: 'center', paddingBottom: 40 }} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
          {inner}
        </ScrollView>
      ) : (
        <View style={{ flex: 1, alignItems: 'center' }}>{inner}</View>
      )}
      {footer}
    </SafeAreaView>
  );
}

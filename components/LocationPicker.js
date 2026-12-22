import React, { useEffect, useMemo, useRef } from 'react';
import { View } from 'react-native';
import { WebView } from 'react-native-webview';
import { buildPickerHtml } from '../utils/pickerHtml';

// Peta pemilih lokasi (native). `point` = {lat, lng, accuracy} atau null jika belum ada pin.
// HTML hanya dibuat sekali (posisi awal); perubahan berikutnya dikirim lewat injectJavaScript agar peta tidak reload.
export default function LocationPicker({ point, onPick, height = 320 }) {
  const ref = useRef(null);
  const first = useRef(point);
  const html = useMemo(() => {
    const p = first.current;
    return buildPickerHtml({
      lat: p ? p.lat : -2.5, lng: p ? p.lng : 118, zoom: p ? 16 : 4, hasPin: !!p, accuracy: p?.accuracy,
    });
  }, []);

  useEffect(() => {
    if (point && ref.current) {
      ref.current.injectJavaScript(`window.moveTo&&window.moveTo(${point.lat},${point.lng},${point.accuracy || 0},${point.zoom || 17});true;`);
    }
  }, [point?.lat, point?.lng, point?.accuracy]);

  return (
    <View style={{ height, borderRadius: 20, overflow: 'hidden', backgroundColor: '#E9EFE4' }}>
      <WebView
        ref={ref}
        originWhitelist={['*']}
        source={{ html, baseUrl: 'https://localhost/' }}
        javaScriptEnabled
        domStorageEnabled
        onMessage={(e) => {
          try {
            const d = JSON.parse(e.nativeEvent.data);
            if (d.type === 'pick') onPick?.(d.lat, d.lng);
          } catch (err) { /* abaikan */ }
        }}
      />
    </View>
  );
}

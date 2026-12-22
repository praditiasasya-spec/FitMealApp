import React, { useEffect, useMemo, useRef } from 'react';
import { View } from 'react-native';
import { buildPickerHtml } from '../utils/pickerHtml';

// Peta pemilih lokasi (web, iframe). Lihat LocationPicker.js untuk catatan perilaku.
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
    const handler = (e) => {
      if (!ref.current || e.source !== ref.current.contentWindow) return;
      try {
        const d = JSON.parse(e.data);
        if (d.type === 'pick') onPick?.(d.lat, d.lng);
      } catch (err) { /* abaikan */ }
    };
    window.addEventListener('message', handler);
    return () => window.removeEventListener('message', handler);
  }, [onPick]);

  useEffect(() => {
    if (point && ref.current?.contentWindow) {
      ref.current.contentWindow.postMessage(
        JSON.stringify({ type: 'move', lat: point.lat, lng: point.lng, acc: point.accuracy || 0, zoom: point.zoom || 17 }), '*'
      );
    }
  }, [point?.lat, point?.lng, point?.accuracy]);

  return (
    <View style={{ height, borderRadius: 20, overflow: 'hidden', backgroundColor: '#E9EFE4' }}>
      {React.createElement('iframe', { ref, srcDoc: html, title: 'Pilih lokasi di peta', style: { border: 0, width: '100%', height: '100%' } })}
    </View>
  );
}

import React, { useEffect, useMemo, useRef } from 'react';
import { View } from 'react-native';
import { buildMapHtml } from '../utils/mapHtml';

export default function StoreMap({ center, stores, selectedId, onSelect, height = 320 }) {
  const ref = useRef(null);
  const html = useMemo(() => buildMapHtml({ center, stores }), [center, stores]);

  useEffect(() => {
    const handler = (e) => {
      if (!ref.current || e.source !== ref.current.contentWindow) return;
      try {
        const d = JSON.parse(e.data);
        if (d.type === 'select') onSelect?.(d.id);
      } catch {}
    };
    window.addEventListener('message', handler);
    return () => window.removeEventListener('message', handler);
  }, [onSelect]);

  useEffect(() => {
    if (selectedId && ref.current?.contentWindow) {
      ref.current.contentWindow.postMessage(JSON.stringify({ type: 'focus', id: selectedId }), '*');
    }
  }, [selectedId]);

  return (
    <View style={{ height, borderRadius: 20, overflow: 'hidden', backgroundColor: '#E9EFE4' }}>
      {React.createElement('iframe', { ref, srcDoc: html, title: 'Peta toko terdekat', style: { border: 0, width: '100%', height: '100%' } })}
    </View>
  );
}

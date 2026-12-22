import React, { useEffect, useMemo, useRef } from 'react';
import { View } from 'react-native';
import { WebView } from 'react-native-webview';
import { buildMapHtml } from '../utils/mapHtml';

export default function StoreMap({ center, stores, selectedId, onSelect, height = 320 }) {
  const ref = useRef(null);
  const html = useMemo(() => buildMapHtml({ center, stores }), [center, stores]);

  useEffect(() => {
    if (selectedId && ref.current) {
      ref.current.injectJavaScript(`window.focusStore(${JSON.stringify(selectedId)});true;`);
    }
  }, [selectedId]);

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
            if (d.type === 'select') onSelect?.(d.id);
          } catch {}
        }}
      />
    </View>
  );
}

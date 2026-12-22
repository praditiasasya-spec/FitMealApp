import * as Location from 'expo-location';
import { haversine, fmtDist } from '../utils/geo';

// ---------------------------------------------------------------- mode akurasi (dipilih pengguna)
// high     : GPS presisi tinggi. Mengambil beberapa sampel dan memakai yang paling akurat.
// balanced : cepat dan hemat baterai (jaringan/Wi-Fi). Akurasi biasanya puluhan sampai ratusan meter.
export const ACCURACY_MODES = {
  high: {
    key: 'high', icon: 'navigate', title: 'Presisi tinggi (GPS)',
    desc: 'Paling akurat, biasanya ±5–30 m di luar ruangan. Butuh GPS aktif dan bisa memakan waktu beberapa detik.',
    accuracy: () => Location.Accuracy.BestForNavigation, goodEnough: 25, softMs: 9000, hardMs: 20000,
  },
  balanced: {
    key: 'balanced', icon: 'wifi', title: 'Seimbang (jaringan / Wi-Fi)',
    desc: 'Cepat dan hemat baterai, tetapi kurang presisi (puluhan sampai ratusan meter). Cocok jika GPS lemah.',
    accuracy: () => Location.Accuracy.Balanced, goodEnough: 150, softMs: 3500, hardMs: 12000,
  },
};

const explainError = (e) => {
  const msg = String(e?.message || e || '');
  if (/denied|permission|izin/i.test(msg)) return 'Izin lokasi ditolak. Aktifkan izin lokasi di pengaturan browser/perangkat, atau pilih lokasi manual.';
  if (/secure|https|insecure/i.test(msg)) return 'Browser hanya mengizinkan GPS lewat HTTPS atau localhost. Gunakan alamat/pin manual, atau buka lewat HTTPS.';
  if (/unavailable|disabled|off/i.test(msg)) return 'Layanan lokasi perangkat sedang mati. Nyalakan GPS lalu coba lagi.';
  return msg || 'Gagal mengambil lokasi.';
};

// Mengambil lokasi dan memilih sampel dengan akurasi terbaik sampai batas waktu.
function sampleBest(cfg) {
  return new Promise((resolve, reject) => {
    let best = null;
    let sub = null;
    let settled = false;
    let soft;
    let hard;
    const finish = (err) => {
      if (settled) return;
      settled = true;
      clearTimeout(soft);
      clearTimeout(hard);
      try { sub && sub.remove(); } catch (e) { /* abaikan */ }
      if (best) resolve(best);
      else reject(err || new Error('Tidak bisa menentukan lokasi. Coba di tempat terbuka atau pilih lokasi manual.'));
    };
    soft = setTimeout(() => { if (best) finish(); }, cfg.softMs);
    hard = setTimeout(() => finish(new Error('Waktu habis saat mencari sinyal lokasi. Coba lagi atau pilih lokasi manual.')), cfg.hardMs);

    Location.watchPositionAsync(
      { accuracy: cfg.accuracy(), timeInterval: 800, distanceInterval: 0 },
      (pos) => {
        const acc = pos.coords.accuracy ?? Infinity;
        if (!best || acc < (best.coords.accuracy ?? Infinity)) best = pos;
        if (acc <= cfg.goodEnough) finish();
      }
    )
      .then((s) => { sub = s; if (settled) { try { s.remove(); } catch (e) { /* abaikan */ } } })
      .catch((e) => finish(e));
  });
}

export async function getCurrentLocation(mode = 'high') {
  const cfg = ACCURACY_MODES[mode] || ACCURACY_MODES.high;
  try {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') throw new Error('Izin lokasi ditolak');
    const enabled = await Location.hasServicesEnabledAsync().catch(() => true);
    if (!enabled) throw new Error('Layanan lokasi mati');
    const pos = await sampleBest(cfg);
    return {
      lat: pos.coords.latitude,
      lng: pos.coords.longitude,
      accuracy: pos.coords.accuracy ?? null,
      label: 'Lokasi saat ini',
      source: 'gps',
      mode: cfg.key,
      at: Date.now(),
    };
  } catch (e) {
    throw new Error(explainError(e));
  }
}

// ---------------------------------------------------------------- pencarian alamat (OpenStreetMap Nominatim)
const shortLabel = (name = '') => name.split(',').slice(0, 3).join(',').trim();

// Mengembalikan sampai 5 saran lokasi, diutamakan di Indonesia tetapi tidak dibatasi.
export async function searchPlaces(query) {
  const url = `https://nominatim.openstreetmap.org/search?format=json&limit=5&addressdetails=0&countrycodes=id&q=${encodeURIComponent(query)}`;
  const res = await fetch(url, { headers: { 'Accept-Language': 'id' } });
  if (!res.ok) throw new Error('Layanan pencarian alamat sedang bermasalah. Coba lagi.');
  let data = await res.json();
  if (!data.length) {
    // coba lagi tanpa batas negara
    const res2 = await fetch(`https://nominatim.openstreetmap.org/search?format=json&limit=5&q=${encodeURIComponent(query)}`, { headers: { 'Accept-Language': 'id' } });
    if (res2.ok) data = await res2.json();
  }
  if (!data.length) throw new Error('Alamat tidak ditemukan. Coba tulis lebih lengkap (jalan, kota) atau geser pin di peta.');
  return data.map((d) => ({
    id: String(d.place_id),
    lat: parseFloat(d.lat),
    lng: parseFloat(d.lon),
    label: shortLabel(d.display_name),
    full: d.display_name,
  }));
}

export async function geocodeAddress(query) {
  const [first] = await searchPlaces(query);
  return { lat: first.lat, lng: first.lng, accuracy: null, label: first.label, source: 'manual', mode: 'manual', at: Date.now() };
}

export async function reverseGeocode(lat, lng) {
  try {
    const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&zoom=17&lat=${lat}&lon=${lng}`, { headers: { 'Accept-Language': 'id' } });
    if (!res.ok) return null;
    const data = await res.json();
    return data.display_name ? shortLabel(data.display_name) : null;
  } catch {
    return null;
  }
}

// ---------------------------------------------------------------- toko bahan makanan di sekitar (OpenStreetMap Overpass, tanpa API key)
const TYPES = {
  supermarket: { label: 'Supermarket', group: 'supermarket', icon: 'cart' },
  convenience: { label: 'Minimarket', group: 'convenience', icon: 'storefront' },
  general: { label: 'Toko kelontong', group: 'convenience', icon: 'storefront' },
  greengrocer: { label: 'Sayur & buah', group: 'fresh', icon: 'leaf' },
  marketplace: { label: 'Pasar', group: 'fresh', icon: 'basket' },
  farm: { label: 'Toko hasil tani', group: 'fresh', icon: 'leaf' },
  butcher: { label: 'Daging', group: 'meat', icon: 'restaurant' },
  seafood: { label: 'Ikan & seafood', group: 'meat', icon: 'fish' },
  health_food: { label: 'Makanan sehat', group: 'supermarket', icon: 'nutrition' },
  deli: { label: 'Deli', group: 'supermarket', icon: 'restaurant' },
  spices: { label: 'Toko bumbu', group: 'supermarket', icon: 'flask' },
  dairy: { label: 'Susu & olahan', group: 'supermarket', icon: 'water' },
};

const ENDPOINTS = ['https://overpass-api.de/api/interpreter', 'https://overpass.kumi.systems/api/interpreter'];

export async function fetchStores(lat, lng, radius) {
  const shops = Object.keys(TYPES).filter((k) => k !== 'marketplace').join('|');
  const around = `(around:${radius},${lat},${lng})`;
  const q = `[out:json][timeout:25];(node["shop"~"^(${shops})$"]${around};way["shop"~"^(${shops})$"]${around};node["amenity"="marketplace"]${around};way["amenity"="marketplace"]${around};);out center 150;`;

  let lastErr;
  for (const url of ENDPOINTS) {
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: `data=${encodeURIComponent(q)}`,
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      const seen = new Set();
      const stores = [];
      for (const el of json.elements || []) {
        const la = el.lat ?? el.center?.lat;
        const lo = el.lon ?? el.center?.lon;
        if (la == null || lo == null) continue;
        const tags = el.tags || {};
        const key = tags.shop || tags.amenity;
        const type = TYPES[key];
        if (!type) continue;
        const id = `${el.type}-${el.id}`;
        if (seen.has(id)) continue;
        seen.add(id);
        const dist = haversine(lat, lng, la, lo);
        stores.push({
          id, lat: la, lng: lo, name: tags.name || type.label, label: type.label, group: type.group, icon: type.icon,
          dist, distText: fmtDist(dist),
          address: [tags['addr:street'], tags['addr:housenumber']].filter(Boolean).join(' ') || null,
          hours: tags.opening_hours || null,
          phone: tags.phone || tags['contact:phone'] || null,
        });
      }
      return stores.sort((a, b) => a.dist - b.dist).slice(0, 50);
    } catch (e) {
      lastErr = e;
    }
  }
  throw new Error(`Gagal memuat data toko (${lastErr?.message || 'jaringan'}). Periksa koneksi lalu coba lagi.`);
}

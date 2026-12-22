export const haversine = (lat1, lon1, lat2, lon2) => {
  const R = 6371000;
  const toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
};

export const fmtDist = (m) => (m < 1000 ? `${Math.max(10, Math.round(m / 10) * 10)} m` : `${(m / 1000).toFixed(1)} km`);

// Penilaian akurasi lokasi (meter)
export const accuracyInfo = (a) => {
  if (a === null || a === undefined) return { text: 'Lokasi dari alamat (manual)', level: 'manual' };
  if (a <= 50) return { text: `Sangat akurat (±${Math.round(a)} m)`, level: 'good' };
  if (a <= 200) return { text: `Akurat (±${Math.round(a)} m)`, level: 'ok' };
  if (a <= 1000) return { text: `Kurang akurat (±${Math.round(a)} m)`, level: 'low' };
  return { text: `Akurasi rendah (±${Math.round(a)} m)`, level: 'bad' };
};

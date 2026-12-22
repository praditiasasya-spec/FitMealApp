export const fmtQty = (n) => {
  if (n === undefined || n === null) return '';
  const r = Math.round(n * 100) / 100;
  const fractions = { 0.25: '¼', 0.5: '½', 0.75: '¾' };
  const whole = Math.floor(r);
  const frac = Math.round((r - whole) * 100) / 100;
  if (fractions[frac]) return `${whole > 0 ? whole : ''}${fractions[frac]}`;
  return String(r);
};

export const stepFor = (qty) => (qty <= 1 ? 0.25 : qty < 5 ? 0.5 : 1);

export const mmss = (sec) => {
  const m = Math.floor(sec / 60).toString().padStart(2, '0');
  const s = Math.floor(sec % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
};

export const initials = (name = '') =>
  name.split(' ').filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('') || 'U';

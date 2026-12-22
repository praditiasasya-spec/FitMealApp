export const isEmail = (v = '') => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());

export const passwordRules = (pw = '') => ({
  length: pw.length >= 8,
  upper: /[A-Z]/.test(pw),
  number: /\d/.test(pw),
  symbol: /[^A-Za-z0-9]/.test(pw),
});

export const passwordScore = (pw = '') => Object.values(passwordRules(pw)).filter(Boolean).length; // 0..4

export const validatePassword = (pw) => {
  const r = passwordRules(pw);
  if (!r.length) return 'Password minimal 8 karakter';
  if (!r.upper) return 'Password harus memuat huruf besar';
  if (!r.number) return 'Password harus memuat angka';
  return null;
};

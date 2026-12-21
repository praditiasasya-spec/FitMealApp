# Spec: Hydration & Articles (`MOD-04` — `hydration-articles`)

## 1. Tujuan
Memisahkan efek samping (*side effects*) timer & vibrasi dari state updater di `CookModeScreen.js`, serta menyelaraskan dokumentasi jumlah layar/tab di `README.md` dengan struktur aktual repo.

## 2. Alur Data
1. **CookModeScreen Timer**: Updater `setLeft` hanya menghitung nilai sisa waktu secara murni; `clearInterval`, `setRunning(false)`, dan `Vibration.vibrate(400)` dijalankan di dalam `useEffect` ketika waktu habis.
2. **README.md**: Catatan jumlah layar/tab dicocokkan dengan `MainTabs.js` dan isi folder `screens/`.

## 3. Acceptance Criteria
- [ ] Updater `setLeft` di `screens/CookModeScreen.js` murni tanpa side effects.
- [ ] Timer selesai tetap memicu getar (`Vibration.vibrate(400)`) dan berhenti tepat waktu.
- [ ] Dokumentasi jumlah layar/tab di `README.md` cocok dengan struktur aktual repo.

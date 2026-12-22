# Spec: Location & Stores (`MOD-02` — `location-stores`)

## 1. Tujuan
Memastikan pemilihan lokasi pada peta (`LocationPicker` Native & Web) tersinkronisasi dengan baik terhadap perubahan zoom, serta menjaga konsistensi filter toko (`convenience` vs `supermarket`) di `StoresScreen`.

## 2. Alur Data
1. **LocationPicker (Native & Web)**: Perubahan `zoom` atau `point?.zoom` memicu `useEffect` untuk memperbarui tampilan WebView/iframe dan validasi koordinat `lat` & `lng`.
2. **StoresScreen**: Filter `supermarket` dan `convenience` menggunakan logika yang sama untuk perhitungan badge, daftar toko, dan tombol "Tampilkan di peta".

## 3. Acceptance Criteria
- [ ] Perubahan `zoom` / `point?.zoom` tersinkron ke WebView (`LocationPicker.js`) dan iframe (`LocationPicker.web.js`).
- [ ] Validasi koordinat `lat` & `lng` di `LocationSetupScreen.js` berjalan normal.
- [ ] Kategori `convenience` tidak tersembunyi saat filter `supermarket` aktif; jumlah badge dan marker peta konsisten.

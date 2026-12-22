# Spec: Auth & Session (`MOD-01` — `auth-session`)

## 1. Tujuan
Menjamin alur autentikasi, pemetaan 4 role SOP (`guest`, `user`, `admin`, `super admin`), serta sinkronisasi gerbang lokasi saat pengguna melakukan login dan sign out.

## 2. Alur Data
1. **Login / Role Mapping**: Pengguna masuk melalui layar autentikasi -> sesi menyimpan identitas dan role (`guest`, `user`, `admin`, `super admin`).
2. **Gerbang Lokasi**: Saat pengguna melakukan `Log out` di `SettingsScreen.js` maupun `ProfileScreen.js`, state lokasi harus di-reset melalui `clearLocation(true)` sebelum `signOut()` dipanggil.

## 3. Acceptance Criteria
- [ ] Pemetaan 4 role SOP terdokumentasi dan selaras dengan `docs/prd.md`.
- [ ] Tombol `Log out` di `screens/SettingsScreen.js` memanggil `clearLocation(true)` sebelum `signOut()`.
- [ ] Tidak ada error state/context saat alur login/logout dijalankan berulang.

# GitHub Issues — FitMealApp / Mood Kitchen (Tim 2 Orang)

Kolom papan GitHub Projects: `Ready` -> `In Progress` -> `In Review` -> `Done`
Pembagian peran:
- **Leader (Sasya):** setup repo/board, dokumen SDD, review PR, approval & merge ke `main`
- **Eksekutor:** eksekusi task di branch fitur, buka PR, revisi sesuai catatan review

---

## Modul 1: `auth-session`
### `[MOD-01][T-01]` Dokumentasi & Verifikasi Alur Autentikasi + Gerbang Lokasi
- **Assignee:** Leader
- **Label:** `docs`, `mod-01`, `role-mapping`
- **Branch:** `docs/mod-01-auth-spec`
- **Deskripsi:** Finalisasi `docs/modules/auth-session/spec.md` & `tasks.md` termasuk pemetaan role (`guest`, `user`, `admin`, `super admin`).
- **Checklist PR:**
  - [ ] Format sesuai `prd.md`
  - [ ] Acceptance criteria jelas

### `[MOD-01][T-02]` Sinkronisasi Reset Lokasi Saat Sign Out di SettingsScreen
- **Assignee:** Eksekutor
- **Label:** `bug`, `mod-01`, `auth`
- **Branch:** `fix/mod-01-settings-signout-location`
- **Deskripsi:** Pastikan tombol `Log out` di `screens/SettingsScreen.js` memanggil `clearLocation(true)` sebelum `signOut()`, selaras dengan `ProfileScreen.js`.
- **Checklist PR:**
  - [ ] Tidak ada error state/context
  - [ ] Alur login/logout teruji

---

## Modul 2: `location-stores`
### `[MOD-02][T-01]` Sinkronisasi Zoom pada LocationPicker (Native & Web)
- **Assignee:** Eksekutor
- **Label:** `bug`, `mod-02`, `maps`
- **Branch:** `fix/mod-02-location-picker-zoom`
- **Deskripsi:** Masukkan `zoom` / `point?.zoom` ke dependency `useEffect` di `components/LocationPicker.js` dan `components/LocationPicker.web.js`.
- **Checklist PR:**
  - [ ] Perubahan zoom tersinkron ke WebView/iframe
  - [ ] Validasi koordinat `lat` & `lng` di `LocationSetupScreen.js`

### `[MOD-02][T-02]` Konsistensi Filter Minimarket (`convenience`) di StoresScreen
- **Assignee:** Eksekutor
- **Label:** `bug`, `mod-02`, `stores`
- **Branch:** `fix/mod-02-stores-convenience-filter`
- **Deskripsi:** Samakan logika hitung, daftar, dan tombol "Tampilkan di peta" di `screens/StoresScreen.js` agar `convenience` tidak tersembunyi saat filter `supermarket` aktif.
- **Checklist PR:**
  - [ ] Jumlah badge & marker peta konsisten
  - [ ] Tidak ada regresi filter jarak

---

## Modul 3: `recipes-mealplan`
### `[MOD-03][T-01]` Trigger Navigasi Kategori Berulang di HomeScreen
- **Assignee:** Eksekutor
- **Label:** `enhancement`, `mod-03`, `navigation`
- **Branch:** `feat/mod-03-home-category-ts`
- **Deskripsi:** Sertakan `ts: Date.now()` pada navigasi kategori ke `Recipes` di `screens/HomeScreen.js` agar konsisten dengan filter `cuisine`.
- **Checklist PR:**
  - [ ] Klik kategori berulang memicu refresh filter
  - [ ] Layout aman di layar mobile & web

### `[MOD-03][T-02]` Responsivitas Grid Kartu di PantryScreen
- **Assignee:** Eksekutor
- **Label:** `ui`, `mod-03`, `responsive`
- **Branch:** `fix/mod-03-pantry-card-width`
- **Deskripsi:** Ganti lebar statis berlebih di `screens/PantryScreen.js` agar grid 3 kolom tetap proporsional di layar sempit.
- **Checklist PR:**
  - [ ] Tidak ada overflow horizontal
  - [ ] Screenshot mobile/web dilampirkan di PR

---

## Modul 4: `hydration-articles`
### `[MOD-04][T-01]` Pisahkan Efek Timer & Vibrasi dari State Updater di CookModeScreen
- **Assignee:** Eksekutor
- **Label:** `refactor`, `mod-04`, `timer`
- **Branch:** `refactor/mod-04-cookmode-effect`
- **Deskripsi:** Pindahkan `clearInterval`, `setRunning(false)`, dan `Vibration.vibrate(400)` keluar dari updater `setLeft` di `screens/CookModeScreen.js` ke `useEffect`.
- **Checklist PR:**
  - [ ] Updater `setLeft` murni
  - [ ] Timer selesai tetap memicu getar & berhenti tepat waktu

### `[MOD-04][T-02]` Koreksi Dokumentasi Jumlah Layar di README.md
- **Assignee:** Leader
- **Label:** `docs`, `mod-04`
- **Branch:** `docs/mod-04-readme-sync`
- **Deskripsi:** Sesuaikan catatan jumlah layar/tab di `README.md` dengan struktur aktual `MainTabs.js` dan folder `screens/`.
- **Checklist PR:**
  - [ ] Cocok dengan struktur folder repo
  - [ ] Siap review akhir sebelum rilis

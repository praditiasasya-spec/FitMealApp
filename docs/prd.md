# Product Requirements Document (PRD) — FitMealApp (Mood-Kitchen)

> **Konteks Tugas**: Dokumen ini disusun sebagai artefak **Spec-Driven Development** untuk mata kuliah **Github Procedure (LMS Primakara)** dengan tim 2 orang: **Leader** (arsitektur, review PR, integrasi, persetujuan) dan **Eksekutor** (implementasi fitur, unit/UI wiring, pembuatan PR).

---

## 1. Ringkasan Produk & Adaptasi Domain

**FitMealApp** (juga dikenal sebagai **mood-kitchen**) adalah aplikasi mobile berbasis **Expo / React Native** untuk membantu pengguna mengelola pola makan sehat, rencana makan (*meal plan*), pencarian bahan/toko terdekat, serta pelacakan hidrasi dan artikel kesehatan.

### Pemetaan & Catatan Kesesuaian terhadap SOP LMS Primakara
Untuk memenuhi standar prosedur LMS Primakara (4 role, alur pengajuan & verifikasi, serta UI brand guide), domain FitMealApp dipetakan sebagai berikut:

| Role pada SOP | Peran di FitMealApp / Mood-Kitchen | Hak Akses & Tanggung Jawab |
| :--- | :--- | :--- |
| **Guest** | Pengunjung belum login | Melihat halaman onboarding/login, pratinjau artikel kesehatan publik, dan daftar resep dasar (read-only). |
| **User** | Pengguna terdaftar | Login/registrasi sesi, melihat & menyimpan resep, menyusun *meal plan* harian, mencatat asupan air (*hydration tracker*), serta mengajukan rekomendasi resep/toko baru. |
| **Admin** | Kurator Konten / Gizi | Memverifikasi pengajuan resep/toko dari User, mengelola data artikel kesehatan, serta memperbarui katalog lokasi toko sehat. |
| **Super Admin / Ketua Persetujuan** | Leader / Approver Utama | Memberikan persetujuan akhir (*final approval*) atas publikasi resep/toko yang telah diverifikasi Admin, mengelola role pengguna, dan mengawasi integritas sistem. |

### Alur Pengajuan & Verifikasi (Workflow)
1. **Pengajuan (User)**: User mengajukan data resep sehat atau lokasi toko bahan makanan melalui form aplikasi (status awal: `Pending`).
2. **Kurasi & Verifikasi (Admin)**: Admin memeriksa kelengkapan nutrisi/alamat toko dan mengubah status menjadi `Verified` atau `Rejected` (dengan catatan revisi).
3. **Persetujuan Akhir (Super Admin / Ketua Persetujuan)**: Ketua Persetujuan meninjau item `Verified` dan menyetujui publikasi (`Approved` / `Published`) agar tampil untuk seluruh User & Guest.

### UI Brand Guide (Ringkas)
- **Tema & Warna**: Mengikuti konfigurasi tema di `src/constants/theme.ts` dengan dukungan *Light Mode* dan *Dark Mode* (`hooks/use-color-scheme.ts`, `hooks/use-theme.ts`).
- **Tipografi & Komponen**: Menggunakan `ThemedText` dan `ThemedView` (`src/components/themed-text.tsx`, `src/components/themed-view.tsx`) agar konsisten di iOS, Android, dan Web.
- **Navigasi**: Berbasis **Expo Router** (`src/app/`) dengan tab/stack yang bersih dan responsif untuk perangkat mobile.

---

## 2. Kebutuhan Fungsional (Functional Requirements)

1. **Auth & Session (`MOD-01`)**
   - Pengguna dapat login, logout, dan mempertahankan sesi lokal.
   - Sistem membedakan hak akses berdasarkan role (`Guest`, `User`, `Admin`, `Super Admin`).
2. **Location & Stores (`MOD-02`)**
   - Pengguna dapat melihat daftar toko bahan makanan sehat terdekat, mencari berdasarkan nama/kategori, dan melihat detail lokasi.
   - User dapat mengajukan toko baru; Admin & Super Admin dapat memverifikasi dan menyetujuinya.
3. **Recipes & Meal Plan (`MOD-03`)**
   - Pengguna dapat menjelajahi katalog resep, melihat detail nutrisi/bahan, dan menambahkannya ke *meal plan* harian.
   - User dapat mengajukan resep baru; Admin & Super Admin dapat memverifikasi dan menyetujuinya.
4. **Hydration & Articles (`MOD-04`)**
   - Pengguna dapat mencatat target dan progres minum air harian (*hydration tracker*).
   - Pengguna dan Guest dapat membaca artikel kesehatan/gizi yang telah dipublikasikan.

---

## 3. Kebutuhan Non-Fungsional (Non-Functional Requirements)

- **Performa**: Transisi antar layar berjalan mulus (60 fps) menggunakan `react-native-reanimated` dan `expo-image` untuk pemuatan gambar yang optimal.
- **Kompatibilitas Lintas Platform**: Berjalan konsisten di Android, iOS, dan Web melalui Expo SDK 58.
- **Kualitas Kode & Type Safety**: Wajib lolos `npx tsc --noEmit` dan `npx expo lint` sebelum PR di-merge ke `main`.
- **Maintainability**: Kode non-route (komponen, hooks, utils, state) dipisahkan di luar `src/app/` sesuai konvensi Expo Router.

---

## 4. Batasan Teknis Repo Saat Ini

Berdasarkan inspeksi `package.json` dan struktur direktori `src/`:
- **Versi Framework**: Menggunakan **Expo SDK 58** (`expo ~58.0.22`), **Expo Router** (`~58.0.29`), **React 19.3.0**, **React Native 0.88.1**, dan **TypeScript ~6.0.3**.
- **Struktur Hybrid (Legacy vs Modern)**: Terdapat folder `src/app/` (Expo Router) sekaligus folder legacy `src/navigation/` (`AppNavigator.js`) dan `src/screens/` (`HomeScreen.js`, `DetailScreen.js`, `LoginScreen.js`). Migrasi bertahap ke `src/app/` diperlukan agar tidak terjadi duplikasi routing.
- **Belum Ada Backend / Database**: Saat ini belum tersedia API server atau database persisten; data awal akan menggunakan *mock data* / *local state* sebelum integrasi API.
- **Batasan Expo Go**: Penambahan modul native baru di luar paket bawaan Expo Go memerlukan *development build* (`npx expo run:android|ios` atau `eas build`).

# Fitmeal — UTS Pemrograman Mobile (React Native + Expo)

## Menjalankan
```bash
npm install
npx expo install --fix     # menyelaraskan versi paket dengan SDK Expo Go di HP kamu
npx expo start             # scan QR dengan Expo Go (HP / iPad)
npx expo start --web       # buka di browser
```

## Akun
- Demo: `demo@moodkitchen.app` / `Demo1234`
- Kode verifikasi Forgot Password (mock): `123456`

## Struktur
- `navigation/` Root stack (Auth ↔ Main) + Bottom Tabs (sidebar kiri di layar lebar)
- `screens/` 18 layar (6 auth + 5 tab + 7 stack)
- `components/` komponen reusable
- `context/` AuthContext (token + hash SHA-256) & AppContext (state + AsyncStorage)
- `data/recipes.js` data dummy; `theme/` design tokens; `hooks/useResponsive.js`; `utils/`

## Fitur tambahan
- **Artikel hidrasi** (`data/articles.js`, `screens/ArticleDetailScreen.js`): kenapa tubuh butuh air, kenapa kebutuhan berbeda, bahaya minum berlebihan, air dari makanan, kalkulator acuan EFSA & National Academies, dan daftar sumber.
- **Resep Salad & Drinks**: 6 salad dan 6 minuman bergizi (ditandai 💧 bila hidrasi tinggi). Estimasi nutrisi bersifat perkiraan.
- **Toko terdekat** (`screens/StoresScreen.js`): lokasi WAJIB diisi (GPS akurasi tinggi atau alamat manual). Menampilkan akurasi lokasi, toko dari OpenStreetMap (Overpass API), peta Leaflet, jarak, filter, dan tombol rute. Dari halaman resep, ada panduan jenis toko untuk tiap bahan.
- Di web, GPS browser hanya aktif lewat `localhost` atau HTTPS. OpenStreetMap tidak memuat stok barang, jadi aplikasi menyarankan jenis toko, bukan ketersediaan bahan.

Setelah update: jalankan `npm install` lalu `npx expo install --fix`.


## Pembaruan terbaru

### Versi web
```bash
npm install
npm run web          # mode pengembangan di browser (http://localhost:8081)
npm run build:web    # hasil build statis ke folder dist/ (siap diunggah ke hosting statis)
npm run serve:web    # coba hasil build secara lokal
```
GPS di browser hanya berjalan lewat **HTTPS atau localhost**. Saat dipublikasikan, pakai hosting ber-HTTPS (Netlify, Vercel, GitHub Pages, dll.).

### Yang baru
1. **Artikel kesehatan (7 artikel)** di tab *Artikel*: pencarian, filter kategori, ringkasan "Intinya", pengatur ukuran huruf (A / A / A) untuk pembaca lansia, dan sumber di tiap artikel. Topik: kebutuhan air (kenapa berbeda, bahaya minum berlebihan, air dari makanan), Isi Piringku, gula-garam-lemak, sayur & buah, hidrasi lansia, membaca label gizi, dan pangan lokal/tempe.
2. **Lokasi wajib setelah login/daftar** (`LocationSetupScreen`): pilih tingkat akurasi (GPS presisi tinggi, seimbang, atau manual), cari alamat, ketuk peta atau geser pin, lihat lingkaran akurasi, dan pakai lokasi terakhir. Lokasi bisa diubah lewat Profil atau tab Peta. Saat logout, lokasi dihapus dan hanya disimpan sebagai "lokasi terakhir".
3. **Tab Peta**: otomatis menampilkan toko/pasar/supermarket terdekat dari lokasi pengguna (OpenStreetMap), toko terdekat, jarak, tombol Rute (Google Maps), pencarian bahan (tempe, ikan, kangkung...), serta panduan bahan per resep dengan jumlah toko tiap jenis. Di layar lebar, peta dan daftar tampil berdampingan.
4. **Resep baru (36)**: 21 khas Nusantara (Jawa, Sumatra, Bali & Nusa Tenggara, Kalimantan, Sulawesi, Maluku & Papua, termasuk jamu dan minuman tradisional) dan 15 masakan dunia (Mediterania, Timur Tengah & Afrika, Asia, Amerika). Filter *Nusantara/Dunia* dan filter daerah ada di tab Resep dan Home.

### Catatan
- Resep baru belum memiliki foto: tampil sebagai kartu emoji + asal daerah. Tambahkan `photo: '<id-unsplash>'` pada resep untuk memakai foto.
- Angka gizi resep adalah perkiraan.
- OpenStreetMap tidak memuat stok barang; aplikasi menyarankan jenis toko yang umumnya menjual bahan tersebut, dan data toko di beberapa daerah bisa belum lengkap.
- Tab *Shopping* dipindah menjadi layar dari ikon keranjang di Home dan menu Profil agar tab bawah tidak terlalu sesak.

## Gabungan FitMeal & Hidrasi
- Pelacak minum harian di Home, target diatur dari kalkulator hidrasi.
- Menu mancanegara (6 resep baru, daerah Eropa) dan Lawar Nangka.

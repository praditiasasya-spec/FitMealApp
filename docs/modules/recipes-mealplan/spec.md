# Spec: Recipes & Meal Plan (`MOD-03` — `recipes-mealplan`)

## 1. Tujuan
Memastikan navigasi kategori resep berulang di `HomeScreen` memicu refresh filter dengan benar, serta menjaga responsivitas grid 3 kolom pada `PantryScreen` di layar sempit.

## 2. Alur Data
1. **HomeScreen -> Recipes**: Parameter navigasi kategori menyertakan `ts: Date.now()` sehingga klik kategori yang sama secara berulang tetap memicu pembaruan filter.
2. **PantryScreen**: Lebar kartu grid dihitung secara proporsional agar 3 kolom muat tanpa overflow horizontal di perangkat mobile maupun web.

## 3. Acceptance Criteria
- [ ] Klik kategori berulang di `screens/HomeScreen.js` memicu refresh filter di `Recipes`.
- [ ] Grid 3 kolom di `screens/PantryScreen.js` tampil proporsional tanpa overflow horizontal di layar sempit.

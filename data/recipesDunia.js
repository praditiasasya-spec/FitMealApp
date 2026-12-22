import { mk } from './recipeFactory';

// Resep sehat dari berbagai negara. Nama bahan memakai istilah Indonesia agar mudah dicari di pasar/toko.
// Angka gizi adalah PERKIRAAN per porsi dan bisa berbeda tergantung bahan dan takaran.
const D = { cuisine: 'Dunia' };

export const dunia = [
  // ------------------------------------------------------------------ MEDITERANIA
  mk({
    ...D, id: 'greek-salad', title: 'Salad Yunani (Horiatiki)', category: 'Salad', emoji: '🫒', region: 'Mediterania', origin: 'Yunani', hydrating: true,
    desc: 'Tomat, timun, bawang merah, zaitun, dan keju feta dengan minyak zaitun dan oregano. Pola makan Mediterania yang segar.',
    time: 10, kcal: 230, protein: 7, fat: 18, carbs: 12, rating: 4.6, mood: ['fresh', 'quick'], tags: ['Yunani', 'Feta', 'Zaitun', 'Hydrating'],
    ing: [['Tomat', 3, 'pcs'], ['Timun', 1, 'pcs'], ['Bawang merah', 0.5, 'pcs'], ['Zaitun hitam', 10, 'pcs'], ['Keju feta', 60, 'g'], ['Minyak zaitun', 1, 'sdm'], ['Oregano kering', 1, 'sdt']],
    steps: ['Potong|Potong tomat dan timun kasar, iris tipis bawang merah.|', 'Susun|Tata di mangkuk bersama zaitun, lalu letakkan feta di atasnya.|', 'Bumbui|Siram minyak zaitun dan taburi oregano. Sajikan dingin.|'],
    tip: 'Feta dan zaitun sudah asin, jadi tidak perlu menambah garam.',
  }),
  mk({
    ...D, id: 'gazpacho', title: 'Gazpacho (Sup Tomat Dingin)', category: 'Lunch', emoji: '🍅', region: 'Mediterania', origin: 'Spanyol (Andalusia)', hydrating: true,
    desc: 'Sup sayur mentah yang disajikan dingin dari tomat, timun, dan paprika. Sempurna untuk cuaca panas.',
    time: 15, kcal: 150, protein: 3, fat: 9, carbs: 16, rating: 4.4, baseServings: 2, mood: ['fresh', 'quick'], tags: ['Spanyol', 'Sup dingin', 'Vegan', 'Hydrating'],
    ing: [['Tomat', 6, 'pcs'], ['Timun', 1, 'pcs'], ['Paprika merah', 1, 'pcs'], ['Bawang putih', 1, 'siung'], ['Minyak zaitun', 2, 'sdm'], ['Cuka apel', 1, 'sdm']],
    steps: ['Blender|Blender tomat, timun, paprika, dan bawang putih sampai halus.|2', 'Bumbui|Tambahkan minyak zaitun, cuka, dan garam. Blender lagi sebentar.|', 'Dinginkan|Simpan di kulkas minimal 1 jam sebelum disajikan.|60'],
  }),
  mk({
    ...D, id: 'minestrone', title: 'Minestrone (Sup Sayur Italia)', category: 'Dinner', emoji: '🍲', region: 'Mediterania', origin: 'Italia',
    desc: 'Sup sayur hangat dengan kacang putih dan pasta kecil. Mengenyangkan, tinggi serat, dan mudah dibuat dalam jumlah banyak.',
    time: 40, kcal: 250, protein: 11, fat: 6, carbs: 40, rating: 4.4, baseServings: 3, mood: ['calm'], tags: ['Italia', 'Sup', 'Kacang putih', 'Vegan'],
    ing: [['Bawang bombai', 1, 'pcs'], ['Wortel', 1, 'pcs'], ['Seledri', 1, 'batang'], ['Buncis', 100, 'g'], ['Tomat kalengan', 200, 'g'], ['Kacang putih matang', 1, 'cup'], ['Pasta kecil', 50, 'g'], ['Kaldu sayur', 800, 'ml'], ['Minyak zaitun', 1, 'sdm']],
    steps: ['Tumis|Tumis bawang bombai, wortel, dan seledri dengan minyak zaitun.|6', 'Rebus|Tambahkan tomat, kaldu, dan buncis. Didihkan lalu kecilkan api.|15', 'Tambah kacang dan pasta|Masukkan kacang putih dan pasta. Masak sampai pasta empuk.|10', 'Sajikan|Beri merica dan garam secukupnya.|'],
  }),
  mk({
    ...D, id: 'hummus-veggie-plate', title: 'Hummus & Sayur Segar', category: 'Snack', emoji: '🥕', region: 'Timur Tengah & Afrika', origin: 'Timur Tengah',
    desc: 'Pasta kacang arab (kadela) dengan wijen dan lemon, disantap dengan wortel dan timun. Camilan sehat berprotein nabati.',
    time: 15, kcal: 260, protein: 10, fat: 13, carbs: 28, rating: 4.5, mood: ['quick', 'calm'], tags: ['Hummus', 'Kacang arab', 'Vegan'],
    ing: [['Kacang arab matang', 1, 'cup'], ['Tahini (pasta wijen)', 2, 'sdm'], ['Jeruk lemon', 1, 'pcs'], ['Bawang putih', 1, 'siung'], ['Minyak zaitun', 1, 'sdm'], ['Wortel', 1, 'pcs'], ['Timun', 1, 'pcs']],
    steps: ['Haluskan|Blender kacang arab, tahini, air lemon, bawang putih, dan sedikit air sampai halus.|3', 'Bumbui|Beri garam. Tuang ke piring, siram minyak zaitun.|', 'Sajikan|Potong wortel dan timun memanjang sebagai pencelup.|'],
    tip: 'Kalau tidak ada tahini, pakai selai kacang tanpa gula sedikit sebagai pengganti.',
  }),

  // ------------------------------------------------------------------ TIMUR TENGAH & AFRIKA
  mk({
    ...D, id: 'tabbouleh', title: 'Tabbouleh', category: 'Salad', emoji: '🌿', region: 'Timur Tengah & Afrika', origin: 'Lebanon', hydrating: true,
    desc: 'Salad peterseli cincang dengan bulgur, tomat, dan lemon. Banyak sayur hijau, ringan, dan harum.',
    time: 25, kcal: 190, protein: 5, fat: 9, carbs: 25, rating: 4.4, mood: ['fresh', 'quick'], tags: ['Lebanon', 'Peterseli', 'Bulgur', 'Vegan'],
    ing: [['Bulgur', 0.25, 'cup'], ['Peterseli', 2, 'ikat'], ['Daun mint', 0.25, 'cup'], ['Tomat', 2, 'pcs'], ['Bawang merah', 0.5, 'pcs'], ['Jeruk lemon', 1, 'pcs'], ['Minyak zaitun', 1, 'sdm']],
    steps: ['Rendam bulgur|Seduh bulgur dengan air panas, tutup, dan diamkan sampai empuk.|15', 'Cincang|Cincang halus peterseli, mint, tomat, dan bawang merah.|', 'Campur|Aduk semua bahan dengan air lemon, minyak zaitun, dan garam. Dinginkan sebelum disajikan.|'],
    tip: 'Pakai nasi merah dingin atau couscous bila bulgur sulit ditemukan.',
  }),
  mk({
    ...D, id: 'shakshuka', title: 'Shakshuka (Telur Saus Tomat)', category: 'Breakfast', emoji: '🍳', region: 'Timur Tengah & Afrika', origin: 'Afrika Utara',
    desc: 'Telur yang dimasak dalam saus tomat paprika berempah jintan. Sarapan tinggi protein dalam satu wajan.',
    time: 25, kcal: 280, protein: 16, fat: 16, carbs: 18, rating: 4.7, mood: ['spicy', 'calm'], tags: ['Shakshuka', 'Telur', 'Tomat'],
    ing: [['Tomat kalengan', 400, 'g'], ['Telur', 4, 'pcs'], ['Paprika merah', 1, 'pcs'], ['Bawang bombai', 1, 'pcs'], ['Bawang putih', 2, 'siung'], ['Jintan bubuk', 1, 'sdt'], ['Paprika bubuk', 1, 'sdt'], ['Minyak zaitun', 1, 'sdm']],
    steps: ['Tumis|Tumis bawang bombai, paprika, dan bawang putih dengan minyak zaitun.|6', 'Bumbui|Tambahkan jintan, paprika bubuk, lalu tomat. Masak sampai mengental.|10', 'Masukkan telur|Buat 4 lekukan, pecahkan telur ke dalamnya. Tutup dan masak sampai putih telur matang.|6'],
    tip: 'Sajikan dengan roti gandum untuk mengelap saus.',
  }),

  // ------------------------------------------------------------------ ASIA
  mk({
    ...D, id: 'miso-soup-tofu', title: 'Sup Miso Tahu', category: 'Lunch', emoji: '🥣', region: 'Asia', origin: 'Jepang', hydrating: true,
    desc: 'Sup kaldu dashi dengan pasta miso, tahu, dan rumput laut wakame. Ringan dan hangat.',
    time: 15, kcal: 90, protein: 7, fat: 3, carbs: 8, rating: 4.3, baseServings: 2, mood: ['calm', 'quick'], tags: ['Jepang', 'Miso', 'Tahu', 'Sup'],
    ing: [['Kaldu dashi', 500, 'ml'], ['Pasta miso', 2, 'sdm'], ['Tahu', 100, 'g'], ['Wakame kering', 1, 'sdm'], ['Daun bawang', 1, 'batang']],
    steps: ['Panaskan|Panaskan dashi sampai hampir mendidih, jangan sampai bergolak.|4', 'Masukkan isian|Masukkan tahu dadu dan wakame, masak sebentar.|3', 'Larutkan miso|Larutkan miso dengan sedikit kuah lalu tuang ke panci. Matikan api, taburi daun bawang.|'],
    tip: 'Miso tinggi garam. Pakai satu sendok dulu lalu cicipi.',
  }),
  mk({
    ...D, id: 'bibimbap', title: 'Bibimbap Sayur', category: 'Lunch', emoji: '🍚', region: 'Asia', origin: 'Korea Selatan',
    desc: 'Semangkuk nasi dengan aneka sayur tumis, telur, dan saus gochujang. Seimbang dan penuh warna.',
    time: 35, kcal: 520, protein: 20, fat: 15, carbs: 74, rating: 4.7, mood: ['spicy', 'calm'], tags: ['Korea', 'Nasi', 'Telur', 'Sayur'], difficulty: 'Medium',
    ing: [['Nasi merah atau putih', 2, 'cup'], ['Bayam', 1, 'ikat'], ['Wortel', 1, 'pcs'], ['Tauge', 100, 'g'], ['Jamur', 100, 'g'], ['Telur', 2, 'pcs'], ['Gochujang', 1, 'sdm'], ['Minyak wijen', 1, 'sdt']],
    steps: ['Siapkan sayur|Rebus bayam dan tauge sebentar. Tumis wortel dan jamur dengan sedikit minyak.|10', 'Masak telur|Goreng telur mata sapi dengan sedikit minyak.|3', 'Rakit|Tata nasi di mangkuk, susun sayur berjajar, letakkan telur di tengah.|', 'Sajikan|Beri gochujang dan minyak wijen, aduk rata sebelum dimakan.|'],
  }),
  mk({
    ...D, id: 'goi-cuon', title: 'Gỏi Cuốn (Lumpia Segar Vietnam)', category: 'Snack', emoji: '🌯', region: 'Asia', origin: 'Vietnam', hydrating: true,
    desc: 'Rice paper berisi udang, soun, dan sayur segar, dicocol saus kacang. Tanpa digoreng.',
    time: 30, kcal: 190, protein: 10, fat: 4, carbs: 28, rating: 4.5, baseServings: 3, mood: ['fresh'], tags: ['Vietnam', 'Lumpia segar', 'Udang'], difficulty: 'Medium',
    ing: [['Kulit rice paper', 6, 'lembar'], ['Udang', 150, 'g'], ['Soun', 50, 'g'], ['Selada', 6, 'lembar'], ['Wortel', 1, 'pcs'], ['Timun', 1, 'pcs'], ['Daun mint', 1, 'genggam'], ['Selai kacang', 2, 'sdm'], ['Kecap asin', 1, 'sdt']],
    steps: ['Siapkan isian|Rebus udang dan seduh soun. Iris wortel dan timun memanjang.|8', 'Basahi kulit|Celupkan rice paper ke air hangat 5 detik sampai lentur.|', 'Gulung|Letakkan selada, mint, sayur, soun, dan udang. Lipat sisi dan gulung rapat.|10', 'Saus|Campur selai kacang, kecap asin, dan air hangat sebagai saus cocolan.|'],
  }),
  mk({
    ...D, id: 'som-tam', title: 'Som Tam (Salad Pepaya Muda)', category: 'Salad', emoji: '🥗', region: 'Asia', origin: 'Thailand', hydrating: true,
    desc: 'Salad pepaya muda parut dengan tomat, kacang panjang, dan kacang tanah. Asam, pedas, manis, dan renyah.',
    time: 15, kcal: 170, protein: 5, fat: 7, carbs: 24, rating: 4.4, baseServings: 2, mood: ['spicy', 'fresh'], tags: ['Thailand', 'Pepaya muda', 'Pedas'],
    ing: [['Pepaya muda', 2, 'cup'], ['Tomat ceri', 0.5, 'cup'], ['Kacang panjang', 50, 'g'], ['Kacang tanah panggang', 2, 'sdm'], ['Bawang putih', 1, 'siung'], ['Cabai rawit', 2, 'pcs'], ['Air jeruk nipis', 2, 'sdm'], ['Kecap ikan', 1, 'sdm'], ['Gula aren', 1, 'sdt']],
    steps: ['Parut pepaya|Kupas dan parut pepaya muda memanjang, rendam sebentar di air dingin agar renyah lalu tiriskan.|5', 'Tumbuk bumbu|Tumbuk kasar bawang putih dan cabai, tambah gula aren, kecap ikan, dan air jeruk nipis.|', 'Campur|Masukkan kacang panjang dan tomat, tumbuk ringan. Campur dengan pepaya dan taburi kacang.|'],
    tip: 'Kecap ikan tinggi garam. Gunakan sedikit dan cicipi dulu.',
  }),
  mk({
    ...D, id: 'dal-tadka', title: 'Dal Tadka (Sup Lentil India)', category: 'Dinner', emoji: '🍛', region: 'Asia', origin: 'India',
    desc: 'Sup lentil kunyit yang diberi tumisan bawang putih dan jintan di akhir. Hangat, kaya protein nabati dan serat.',
    time: 35, kcal: 300, protein: 16, fat: 7, carbs: 45, rating: 4.6, baseServings: 3, mood: ['calm', 'spicy'], tags: ['India', 'Lentil', 'Vegan'],
    ing: [['Lentil merah', 1, 'cup'], ['Tomat', 2, 'pcs'], ['Bawang bombai', 1, 'pcs'], ['Bawang putih', 3, 'siung'], ['Jahe', 1, 'cm'], ['Kunyit bubuk', 0.5, 'sdt'], ['Jintan', 1, 'sdt'], ['Minyak', 1, 'sdm'], ['Air', 600, 'ml']],
    steps: ['Rebus lentil|Rebus lentil dengan air, kunyit, dan tomat sampai lembut dan mengental.|20', 'Buat tadka|Panaskan minyak, tumis jintan, bawang putih, jahe, dan bawang bombai sampai harum.|5', 'Gabungkan|Tuang tumisan ke lentil, beri garam, dan aduk. Sajikan dengan nasi atau roti gandum.|'],
  }),

  // ------------------------------------------------------------------ AMERIKA
  mk({
    ...D, id: 'poke-bowl', title: 'Poke Bowl Tuna & Edamame', category: 'Lunch', emoji: '🍣', region: 'Amerika', origin: 'Hawaii (AS)',
    desc: 'Nasi dengan potongan tuna segar, edamame, alpukat, dan timun dengan saus kecap wijen. Segar dan bergizi.',
    time: 20, kcal: 480, protein: 30, fat: 17, carbs: 52, rating: 4.6, mood: ['fresh', 'quick'], tags: ['Hawaii', 'Tuna', 'Alpukat', 'Edamame'],
    ing: [['Nasi', 1.5, 'cup'], ['Tuna segar kualitas sashimi', 150, 'g'], ['Edamame', 0.5, 'cup'], ['Alpukat', 0.5, 'pcs'], ['Timun', 0.5, 'pcs'], ['Kecap asin', 1, 'sdm'], ['Minyak wijen', 1, 'sdt'], ['Wijen', 1, 'sdt']],
    steps: ['Bumbui tuna|Potong dadu tuna, campur dengan kecap asin dan minyak wijen. Diamkan 10 menit di kulkas.|10', 'Siapkan topping|Iris alpukat dan timun, rebus edamame.|', 'Susun|Tata nasi di mangkuk, letakkan topping berjajar, taburi wijen.|'],
    tip: 'Pakai ikan khusus sashimi dan simpan dingin. Jika ragu, ganti tuna dengan tahu panggang atau udang matang.',
  }),
  mk({
    ...D, id: 'black-bean-bowl', title: 'Mangkuk Kacang Hitam Meksiko', category: 'Lunch', emoji: '🌽', region: 'Amerika', origin: 'Meksiko',
    desc: 'Nasi merah, kacang hitam, jagung, tomat, dan alpukat dengan perasan jeruk nipis. Protein nabati dan serat tinggi.',
    time: 20, kcal: 460, protein: 17, fat: 13, carbs: 70, rating: 4.4, mood: ['calm', 'quick'], tags: ['Meksiko', 'Kacang hitam', 'Vegan'],
    ing: [['Nasi merah', 1.5, 'cup'], ['Kacang hitam matang', 1, 'cup'], ['Jagung manis', 0.5, 'cup'], ['Tomat', 1, 'pcs'], ['Alpukat', 0.5, 'pcs'], ['Daun ketumbar', 2, 'sdm'], ['Jeruk nipis', 1, 'pcs'], ['Jintan bubuk', 0.5, 'sdt']],
    steps: ['Panaskan kacang|Panaskan kacang hitam dengan jintan dan sedikit air.|5', 'Siapkan topping|Potong tomat dan alpukat, campur jagung dengan daun ketumbar.|', 'Rakit|Tata nasi, kacang, dan topping dalam mangkuk. Peras jeruk nipis di atasnya.|'],
  }),

  // ------------------------------------------------------------------ MINUMAN DUNIA
  mk({
    ...D, id: 'agua-fresca-melon', title: 'Agua Fresca Melon', category: 'Drinks', emoji: '🍈', region: 'Amerika', origin: 'Meksiko', hydrating: true,
    desc: 'Minuman buah segar dari melon, air, dan jeruk nipis. Sedikit gula atau tanpa gula tambahan.',
    time: 5, kcal: 70, protein: 1, fat: 0, carbs: 17, rating: 4.5, baseServings: 3, mood: ['fresh', 'quick'], tags: ['Meksiko', 'Melon', 'Hydrating'],
    ing: [['Melon', 3, 'cup'], ['Air dingin', 1, 'cup'], ['Jeruk nipis', 1, 'pcs'], ['Es batu', 1, 'cup']],
    steps: ['Blender|Blender melon dengan air dan perasan jeruk nipis sampai halus.|2', 'Saring (opsional)|Saring jika ingin lebih bening, lalu tuang ke gelas berisi es.|'],
  }),
  mk({
    ...D, id: 'ayran', title: 'Ayran (Minuman Yoghurt Turki)', category: 'Drinks', emoji: '🥛', region: 'Timur Tengah & Afrika', origin: 'Turki', hydrating: true,
    desc: 'Yoghurt tawar dikocok dengan air dingin dan sejumput garam. Menyegarkan dan menenangkan perut.',
    time: 3, kcal: 80, protein: 5, fat: 3, carbs: 8, rating: 4.2, baseServings: 1, mood: ['quick', 'fresh'], tags: ['Turki', 'Yoghurt', 'Hydrating'],
    ing: [['Yoghurt tawar', 0.5, 'cup'], ['Air dingin', 0.5, 'cup'], ['Garam', 1, 'pinch'], ['Daun mint', 3, 'lembar']],
    steps: ['Kocok|Kocok yoghurt dengan air dingin dan garam sampai licin.|1', 'Sajikan|Tuang ke gelas, beri mint, dan minum dingin.|'],
    tip: 'Jika belum terbiasa dengan rasa asin, mulai dengan garam yang sangat sedikit.',
  }),
];

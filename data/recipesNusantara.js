import { mk } from './recipeFactory';

// Resep sehat khas Nusantara. Dibuat versi ringan: santan encer/sedikit, gula minim, lebih banyak sayur, dikukus/dipepes/direbus.
// Angka gizi adalah PERKIRAAN per porsi dan bisa berbeda tergantung bahan dan takaran.
const N = { cuisine: 'Nusantara' };

export const nusantara = [
  // ------------------------------------------------------------------ JAWA
  mk({
    ...N, id: 'pecel-sayur', title: 'Pecel Sayur', category: 'Lunch', emoji: '🥗', region: 'Jawa', origin: 'Jawa Timur (Madiun, Blitar)', hydrating: true,
    desc: 'Aneka sayur rebus dengan sambal kacang pedas manis dan tempe kukus. Kaya serat, protein nabati, dan mudah dibuat.',
    time: 25, kcal: 380, protein: 17, fat: 18, carbs: 38, rating: 4.7, mood: ['fresh', 'calm'], tags: ['Pecel', 'Sayur', 'Tempe', 'Jawa'],
    ing: [['Bayam', 1, 'ikat'], ['Kacang panjang', 100, 'g'], ['Tauge', 100, 'g'], ['Kol', 100, 'g'], ['Tempe', 100, 'g'], ['Kacang tanah goreng', 60, 'g'], ['Cabai rawit', 3, 'pcs'], ['Kencur', 1, 'cm'], ['Gula merah', 1, 'sdt'], ['Daun jeruk', 2, 'lembar'], ['Asam jawa', 1, 'sdt']],
    steps: ['Rebus sayur|Rebus kacang panjang, kol, bayam, dan tauge bergantian sebentar saja sampai matang tapi masih renyah. Tiriskan.|6', 'Kukus tempe|Kukus tempe lalu potong dadu.|10', 'Haluskan bumbu|Ulek kacang tanah, cabai, kencur, gula merah, daun jeruk, dan garam. Encerkan dengan air asam jawa sampai kental sedang.|', 'Sajikan|Tata sayur dan tempe di piring, siram sambal pecel secukupnya.|'],
    tip: 'Pakai kacang tanah lebih sedikit dan air lebih banyak supaya bumbu lebih ringan, tapi tetap gurih.',
  }),
  mk({
    ...N, id: 'gado-gado', title: 'Gado-Gado Betawi', category: 'Lunch', emoji: '🥜', region: 'Jawa', origin: 'Jakarta (Betawi)', hydrating: true,
    desc: 'Salad ala Indonesia: sayur rebus, tahu, tempe, telur, dan timun dengan saus kacang. Satu piring sudah lengkap gizinya.',
    time: 30, kcal: 450, protein: 22, fat: 22, carbs: 42, rating: 4.6, mood: ['calm', 'fresh'], tags: ['Gado-gado', 'Kacang', 'Telur', 'Betawi'],
    ing: [['Kentang', 1, 'pcs'], ['Bayam', 0.5, 'ikat'], ['Kol', 100, 'g'], ['Tauge', 50, 'g'], ['Kacang panjang', 50, 'g'], ['Timun', 1, 'pcs'], ['Tahu', 100, 'g'], ['Tempe', 50, 'g'], ['Telur', 2, 'pcs'], ['Kacang tanah goreng', 60, 'g'], ['Bawang putih', 1, 'siung'], ['Cabai rawit', 2, 'pcs'], ['Gula merah', 1, 'sdt'], ['Jeruk nipis', 1, 'sdm']],
    steps: ['Rebus telur dan kentang|Rebus telur 10 menit dan kentang sampai empuk. Kupas lalu potong.|12', 'Rebus sayur|Rebus kol, bayam, kacang panjang, dan tauge sebentar. Tiriskan.|5', 'Panggang tahu dan tempe|Panggang atau kukus tahu dan tempe, potong dadu.|8', 'Buat saus|Ulek kacang, bawang putih, cabai, gula merah, garam, dan jeruk nipis. Tambah air hangat sampai kental.|', 'Sajikan|Tata semua bahan, siram saus, dan tambahkan irisan timun.|'],
    tip: 'Tahu dan tempe dipanggang, bukan digoreng, untuk mengurangi minyak.',
  }),
  mk({
    ...N, id: 'urap-sayur', title: 'Urap Sayuran', category: 'Lunch', emoji: '🥥', region: 'Jawa', origin: 'Jawa Tengah & Yogyakarta', hydrating: true,
    desc: 'Sayur rebus dibalur kelapa parut berbumbu kencur dan cabai. Segar, harum, dan ringan.',
    time: 25, kcal: 210, protein: 7, fat: 12, carbs: 20, rating: 4.4, mood: ['fresh', 'calm'], tags: ['Urap', 'Kelapa', 'Sayur', 'Vegan'],
    ing: [['Bayam', 1, 'ikat'], ['Kacang panjang', 100, 'g'], ['Tauge', 100, 'g'], ['Kelapa parut', 80, 'g'], ['Bawang putih', 1, 'siung'], ['Kencur', 1, 'cm'], ['Cabai merah', 2, 'pcs'], ['Daun jeruk', 2, 'lembar'], ['Gula merah', 0.5, 'sdt']],
    steps: ['Rebus sayur|Rebus bayam, kacang panjang, dan tauge sebentar. Tiriskan dan dinginkan.|5', 'Haluskan bumbu|Ulek bawang putih, kencur, cabai, gula merah, dan garam.|', 'Kukus kelapa|Campur kelapa parut dengan bumbu dan daun jeruk, kukus 15 menit.|15', 'Aduk|Campur sayur dengan kelapa berbumbu sampai rata. Sajikan hangat atau dingin.|'],
    tip: 'Urap paling enak dimakan di hari yang sama agar kelapanya tidak cepat basi.',
  }),
  mk({
    ...N, id: 'karedok', title: 'Karedok', category: 'Salad', emoji: '🥒', region: 'Jawa', origin: 'Jawa Barat (Sunda)', hydrating: true,
    desc: 'Salad sayur mentah khas Sunda dengan bumbu kacang kencur. Renyah, segar, dan penuh air.',
    time: 20, kcal: 280, protein: 10, fat: 18, carbs: 22, rating: 4.5, mood: ['fresh', 'quick'], tags: ['Karedok', 'Sayur mentah', 'Sunda', 'Vegan'],
    ing: [['Kol', 100, 'g'], ['Kacang panjang', 80, 'g'], ['Tauge', 50, 'g'], ['Timun', 1, 'pcs'], ['Terong hijau', 1, 'pcs'], ['Kemangi', 1, 'genggam'], ['Kacang tanah goreng', 60, 'g'], ['Kencur', 1, 'cm'], ['Cabai rawit', 2, 'pcs'], ['Gula merah', 1, 'sdt'], ['Jeruk nipis', 1, 'sdm']],
    steps: ['Cuci dan iris|Cuci semua sayur sampai bersih (pakai air matang untuk bilasan terakhir). Iris tipis kol, timun, terong, dan kacang panjang.|', 'Ulek bumbu|Ulek kacang, kencur, cabai, gula merah, garam, dan jeruk nipis. Tambah sedikit air.|', 'Campur|Aduk sayur dengan bumbu dan taburi kemangi. Sajikan segera.|'],
    tip: 'Karena sayurnya mentah, cuci bersih dan pilih sayur yang segar.',
  }),
  mk({
    ...N, id: 'sayur-bening-bayam-jagung', title: 'Sayur Bening Bayam Jagung', category: 'Lunch', emoji: '🥬', region: 'Jawa', origin: 'Jawa (masakan rumah)', hydrating: true,
    desc: 'Sup bening ringan dengan bayam dan jagung manis. Hangat, menghidrasi, dan rendah lemak.',
    time: 15, kcal: 95, protein: 4, fat: 1, carbs: 20, rating: 4.3, mood: ['calm', 'quick'], tags: ['Sayur bening', 'Sup', 'Vegan', 'Hydrating'],
    ing: [['Bayam', 1, 'ikat'], ['Jagung manis', 1, 'pcs'], ['Bawang merah', 2, 'siung'], ['Bawang putih', 1, 'siung'], ['Air', 600, 'ml'], ['Gula', 0.25, 'sdt']],
    steps: ['Didihkan air|Rebus air bersama irisan bawang merah dan bawang putih.|5', 'Masukkan jagung|Tambahkan jagung yang sudah dipipil atau dipotong. Masak sampai empuk.|8', 'Masukkan bayam|Masukkan bayam, garam, dan sedikit gula. Angkat begitu layu agar warnanya tetap hijau.|2'],
  }),
  mk({
    ...N, id: 'soto-ayam-bening', title: 'Soto Ayam Bening', category: 'Lunch', emoji: '🍲', region: 'Jawa', origin: 'Jawa Timur', hydrating: true,
    desc: 'Soto dengan kuah kunyit bening tanpa santan. Hangat, wangi serai dan jahe, penuh protein.',
    time: 45, kcal: 320, protein: 28, fat: 9, carbs: 30, rating: 4.6, baseServings: 2, mood: ['calm', 'spicy'], tags: ['Soto', 'Ayam', 'Kuah bening', 'Hydrating'],
    ing: [['Dada ayam', 250, 'g'], ['Bihun', 50, 'g'], ['Tauge', 50, 'g'], ['Telur', 2, 'pcs'], ['Bawang putih', 3, 'siung'], ['Kunyit', 2, 'cm'], ['Jahe', 2, 'cm'], ['Serai', 1, 'batang'], ['Daun jeruk', 3, 'lembar'], ['Seledri', 1, 'batang'], ['Jeruk nipis', 1, 'pcs'], ['Air', 1, 'l']],
    steps: ['Rebus ayam|Rebus ayam dalam air sampai matang. Angkat, suwir, sisihkan kaldunya.|20', 'Tumis bumbu|Tumis bawang putih, kunyit, dan jahe yang dihaluskan dengan sedikit minyak sampai harum.|4', 'Buat kuah|Masukkan tumisan, serai, dan daun jeruk ke kaldu. Didihkan, beri garam dan merica.|10', 'Siapkan isian|Seduh bihun, rebus telur, dan siapkan tauge.|8', 'Sajikan|Tata bihun, tauge, ayam, dan telur di mangkuk. Siram kuah panas, beri seledri dan jeruk nipis.|'],
    tip: 'Buang lemak yang mengambang di permukaan kaldu agar kuah lebih ringan.',
  }),
  mk({
    ...N, id: 'pepes-ikan-nila', title: 'Pepes Ikan Nila', category: 'Dinner', emoji: '🐟', region: 'Jawa', origin: 'Jawa Barat (Sunda)',
    desc: 'Ikan berbumbu kunyit dan kemangi dibungkus daun pisang lalu dikukus. Tanpa minyak, penuh aroma, tinggi protein.',
    time: 50, kcal: 260, protein: 32, fat: 12, carbs: 6, rating: 4.7, mood: ['calm', 'spicy'], tags: ['Pepes', 'Ikan', 'Dikukus', 'Sunda'], difficulty: 'Medium',
    ing: [['Ikan nila', 400, 'g'], ['Bawang merah', 4, 'siung'], ['Bawang putih', 2, 'siung'], ['Cabai merah', 3, 'pcs'], ['Kunyit', 1, 'cm'], ['Tomat', 1, 'pcs'], ['Kemangi', 1, 'genggam'], ['Serai', 1, 'batang'], ['Daun salam', 2, 'lembar'], ['Daun pisang', 2, 'lembar']],
    steps: ['Bersihkan ikan|Cuci ikan, lumuri jeruk nipis atau garam, diamkan beberapa menit.|5', 'Haluskan bumbu|Haluskan bawang merah, bawang putih, cabai, kunyit, dan garam. Campur dengan irisan tomat dan kemangi.|', 'Bungkus|Olesi ikan dengan bumbu, letakkan di daun pisang bersama daun salam dan serai. Bungkus dan semat.|', 'Kukus|Kukus bungkusan sampai matang. Bisa dilanjutkan dipanggang sebentar agar lebih harum.|30'],
    tip: 'Tanpa daun pisang, bungkus dengan aluminium foil.',
  }),
  mk({
    ...N, id: 'pepes-tahu-jamur', title: 'Pepes Tahu Jamur', category: 'Snack', emoji: '🍄', region: 'Jawa', origin: 'Jawa Barat (Sunda)',
    desc: 'Tahu dan jamur dibumbu rempah, dibungkus daun pisang, lalu dikukus. Camilan atau lauk nabati yang ringan.',
    time: 40, kcal: 140, protein: 11, fat: 8, carbs: 7, rating: 4.3, mood: ['calm', 'quick'], tags: ['Pepes', 'Tahu', 'Jamur', 'Vegan'],
    ing: [['Tahu', 200, 'g'], ['Jamur tiram', 100, 'g'], ['Bawang merah', 3, 'siung'], ['Bawang putih', 2, 'siung'], ['Cabai rawit', 2, 'pcs'], ['Kemangi', 1, 'genggam'], ['Daun pisang', 2, 'lembar']],
    steps: ['Haluskan tahu|Hancurkan tahu kasar, campur dengan jamur yang disuwir.|', 'Bumbui|Haluskan bawang dan cabai, campur ke tahu bersama kemangi dan garam.|', 'Bungkus|Bagi menjadi beberapa bungkus dengan daun pisang dan semat.|', 'Kukus|Kukus 25 menit sampai matang dan harum.|25'],
  }),

  // ------------------------------------------------------------------ SUMATRA
  mk({
    ...N, id: 'pindang-ikan-palembang', title: 'Pindang Ikan Palembang', category: 'Dinner', emoji: '🍲', region: 'Sumatra', origin: 'Sumatra Selatan (Palembang)', hydrating: true,
    desc: 'Sup ikan kuah bening asam-pedas dengan nanas dan tomat. Segar dan tidak berlemak karena tanpa santan.',
    time: 35, kcal: 240, protein: 30, fat: 7, carbs: 14, rating: 4.5, mood: ['spicy', 'fresh'], tags: ['Pindang', 'Ikan', 'Kuah bening', 'Palembang'],
    ing: [['Ikan patin atau nila', 400, 'g'], ['Nanas', 100, 'g'], ['Tomat', 2, 'pcs'], ['Cabai rawit', 4, 'pcs'], ['Bawang merah', 3, 'siung'], ['Bawang putih', 2, 'siung'], ['Serai', 1, 'batang'], ['Lengkuas', 2, 'cm'], ['Kemangi', 1, 'genggam'], ['Air', 700, 'ml']],
    steps: ['Siapkan ikan|Cuci ikan dan lumuri jeruk nipis atau garam.|', 'Rebus bumbu|Didihkan air dengan bawang yang digeprek, serai, lengkuas, dan cabai.|8', 'Masukkan ikan|Masukkan ikan dan nanas. Masak dengan api kecil sampai ikan matang.|12', 'Finishing|Tambahkan tomat, garam, sedikit gula, dan kemangi. Angkat.|3'],
    tip: 'Nanas memberi rasa asam segar alami sehingga garam bisa dikurangi.',
  }),

  mk({
    ...N, id: 'asam-padeh-tongkol', title: 'Asam Padeh Ikan Tongkol', category: 'Lunch', emoji: '🌶️', region: 'Sumatra', origin: 'Sumatra Barat (Padang)',
    desc: 'Ikan tongkol dimasak dengan kuah cabai merah, tomat, dan asam. Pedas segar tanpa santan.',
    time: 35, kcal: 250, protein: 29, fat: 10, carbs: 9, rating: 4.5, mood: ['spicy'], tags: ['Asam padeh', 'Tongkol', 'Padang', 'Pedas'],
    ing: [['Ikan tongkol', 350, 'g'], ['Cabai merah', 6, 'pcs'], ['Bawang merah', 4, 'siung'], ['Bawang putih', 2, 'siung'], ['Tomat', 2, 'pcs'], ['Kunyit', 1, 'cm'], ['Jahe', 1, 'cm'], ['Serai', 1, 'batang'], ['Asam jawa', 1, 'sdm'], ['Daun kunyit', 1, 'lembar'], ['Air', 400, 'ml']],
    steps: ['Bumbui ikan|Lumuri ikan dengan jeruk nipis dan garam, diamkan sebentar.|5', 'Tumis bumbu|Haluskan cabai, bawang, kunyit, dan jahe. Tumis dengan sedikit minyak bersama serai dan daun kunyit.|6', 'Masak|Tuang air dan asam jawa, masukkan ikan dan tomat. Masak api sedang sampai kuah menyusut.|20', 'Koreksi rasa|Beri garam dan sedikit gula bila perlu.|'],
    tip: 'Biji cabai dibuang untuk mengurangi pedas tanpa menghilangkan warna.',
  }),

  // ------------------------------------------------------------------ BALI & NUSA TENGGARA
  mk({
    ...N, id: 'plecing-kangkung', title: 'Plecing Kangkung', category: 'Lunch', emoji: '🌶️', region: 'Bali & Nusa Tenggara', origin: 'Lombok, NTB', hydrating: true,
    desc: 'Kangkung rebus dengan sambal tomat terasi yang dibakar. Pedas, segar, dan cepat dibuat.',
    time: 20, kcal: 150, protein: 6, fat: 8, carbs: 14, rating: 4.5, mood: ['spicy', 'quick'], tags: ['Plecing', 'Kangkung', 'Pedas', 'Lombok'],
    ing: [['Kangkung', 2, 'ikat'], ['Tomat', 2, 'pcs'], ['Cabai rawit', 6, 'pcs'], ['Bawang merah', 3, 'siung'], ['Terasi', 0.5, 'sdt'], ['Jeruk nipis', 1, 'sdm'], ['Kacang tanah goreng', 2, 'sdm'], ['Kelapa parut sangrai', 2, 'sdm']],
    steps: ['Rebus kangkung|Rebus kangkung sebentar sampai layu tapi hijau. Tiriskan.|3', 'Bakar bumbu|Bakar atau sangrai tomat, cabai, bawang merah, dan terasi sampai harum.|8', 'Ulek sambal|Ulek bumbu bakar kasar, beri garam dan jeruk nipis.|', 'Sajikan|Tata kangkung, siram sambal, taburi kacang dan kelapa sangrai.|'],
    tip: 'Kurangi cabai bila tidak tahan pedas. Sambalnya tetap enak.',
  }),
  mk({
    ...N, id: 'ikan-bakar-sambal-matah', title: 'Ikan Bakar Sambal Matah', category: 'Dinner', emoji: '🔥', region: 'Bali & Nusa Tenggara', origin: 'Bali',
    desc: 'Ikan bakar dengan sambal matah mentah dari serai, bawang merah, dan jeruk limau. Segar, wangi, tanpa santan.',
    time: 30, kcal: 280, protein: 30, fat: 14, carbs: 8, rating: 4.7, mood: ['spicy', 'fresh'], tags: ['Ikan bakar', 'Sambal matah', 'Bali'],
    ing: [['Ikan kembung atau tongkol', 400, 'g'], ['Bawang merah', 5, 'siung'], ['Serai', 2, 'batang'], ['Cabai rawit', 5, 'pcs'], ['Daun jeruk', 3, 'lembar'], ['Jeruk limau', 2, 'pcs'], ['Minyak kelapa', 1, 'sdm']],
    steps: ['Bumbui ikan|Lumuri ikan dengan jeruk nipis, kunyit, dan garam. Diamkan.|10', 'Bakar ikan|Bakar atau panggang ikan sampai matang di kedua sisi.|12', 'Buat sambal matah|Iris sangat tipis bawang merah, serai, cabai, dan daun jeruk. Campur dengan minyak kelapa panas, air jeruk limau, dan garam.|', 'Sajikan|Siram sambal matah di atas ikan bakar.|'],
    tip: 'Panggang di oven atau teflon jika tidak punya panggangan.',
  }),

  // ------------------------------------------------------------------ KALIMANTAN
  mk({
    ...N, id: 'soto-banjar-ringan', title: 'Soto Banjar Ringan', category: 'Lunch', emoji: '🍜', region: 'Kalimantan', origin: 'Kalimantan Selatan (Banjarmasin)', hydrating: true,
    desc: 'Soto kuah bening berempah dengan ayam suwir, soun, dan telur. Aroma kayu manis dan cengkih yang khas.',
    time: 50, kcal: 340, protein: 29, fat: 10, carbs: 33, rating: 4.5, baseServings: 2, mood: ['calm', 'spicy'], tags: ['Soto', 'Banjar', 'Ayam', 'Kuah bening'], difficulty: 'Medium',
    ing: [['Dada ayam', 250, 'g'], ['Soun', 50, 'g'], ['Telur', 2, 'pcs'], ['Kentang', 1, 'pcs'], ['Bawang merah', 4, 'siung'], ['Bawang putih', 3, 'siung'], ['Jahe', 2, 'cm'], ['Kayu manis', 1, 'batang'], ['Cengkih', 3, 'pcs'], ['Pala', 0.25, 'sdt'], ['Seledri', 1, 'batang'], ['Jeruk nipis', 1, 'pcs'], ['Air', 1, 'l']],
    steps: ['Rebus ayam|Rebus ayam dengan kayu manis dan cengkih sampai matang. Suwir ayamnya.|20', 'Tumis bumbu|Tumis bawang merah, bawang putih, jahe, dan pala yang dihaluskan sampai harum.|5', 'Buat kuah|Masukkan tumisan ke kaldu, beri garam dan merica. Didihkan.|10', 'Siapkan isian|Rebus telur dan kentang, seduh soun.|10', 'Sajikan|Tata soun, ayam, telur, dan kentang. Siram kuah dan beri seledri dan jeruk nipis.|'],
  }),

  // ------------------------------------------------------------------ SULAWESI
  mk({
    ...N, id: 'tinutuan-bubur-manado', title: 'Tinutuan (Bubur Manado)', category: 'Breakfast', emoji: '🥣', region: 'Sulawesi', origin: 'Sulawesi Utara (Manado)', hydrating: true,
    desc: 'Bubur nasi dengan labu kuning, jagung, dan sayur hijau. Sarapan hangat, mengenyangkan, dan kaya serat.',
    time: 40, kcal: 260, protein: 7, fat: 3, carbs: 52, rating: 4.5, baseServings: 3, mood: ['calm', 'fresh'], tags: ['Bubur', 'Manado', 'Labu', 'Vegan'],
    ing: [['Beras', 0.5, 'cup'], ['Labu kuning', 150, 'g'], ['Jagung manis', 1, 'pcs'], ['Singkong', 100, 'g'], ['Bayam', 1, 'ikat'], ['Kangkung', 1, 'ikat'], ['Kemangi', 1, 'genggam'], ['Serai', 1, 'batang'], ['Air', 1.2, 'l']],
    steps: ['Masak bubur|Rebus beras bersama serai dan air sampai setengah lembut.|20', 'Masukkan umbi|Tambahkan labu, singkong, dan jagung. Masak sampai empuk dan mengental.|15', 'Masukkan sayur|Masukkan bayam, kangkung, dan kemangi. Beri garam dan masak sebentar.|3', 'Sajikan|Sajikan hangat dengan sambal dan ikan asin panggang atau tempe jika suka.|'],
    tip: 'Pakai labu lebih banyak agar bubur manis alami tanpa gula.',
  }),
  mk({
    ...N, id: 'pallumara-ikan', title: 'Pallu Mara (Sup Ikan Asam)', category: 'Dinner', emoji: '🐠', region: 'Sulawesi', origin: 'Sulawesi Selatan (Makassar)', hydrating: true,
    desc: 'Sup ikan kuah bening kuning yang asam, segar, dan harum kunyit. Tinggi protein dan rendah lemak.',
    time: 30, kcal: 220, protein: 28, fat: 7, carbs: 10, rating: 4.6, mood: ['fresh', 'spicy'], tags: ['Pallu mara', 'Ikan', 'Makassar', 'Kuah bening'],
    ing: [['Ikan bandeng atau kakap', 400, 'g'], ['Kunyit', 2, 'cm'], ['Jahe', 2, 'cm'], ['Bawang merah', 4, 'siung'], ['Bawang putih', 2, 'siung'], ['Tomat', 2, 'pcs'], ['Asam jawa', 1, 'sdm'], ['Serai', 1, 'batang'], ['Cabai rawit', 3, 'pcs'], ['Kemangi', 1, 'genggam'], ['Air', 800, 'ml']],
    steps: ['Haluskan bumbu|Haluskan bawang merah, bawang putih, kunyit, dan jahe.|', 'Tumis|Tumis bumbu dengan sedikit minyak sampai harum bersama serai.|4', 'Rebus|Tuang air dan asam jawa, didihkan. Masukkan ikan dan tomat.|15', 'Finishing|Beri garam, cabai, dan kemangi. Angkat saat ikan matang.|3'],
    tip: 'Tambahkan sedikit perasan jeruk nipis di akhir untuk kesegaran ekstra.',
  }),

  // ------------------------------------------------------------------ MALUKU & PAPUA
  mk({
    ...N, id: 'ikan-kuah-kuning-papeda', title: 'Ikan Kuah Kuning & Papeda', category: 'Dinner', emoji: '🍥', region: 'Maluku & Papua', origin: 'Maluku & Papua', hydrating: true,
    desc: 'Ikan segar dalam kuah kunyit asam pedas, disantap dengan papeda dari sagu. Tanpa santan, tinggi protein.',
    time: 40, kcal: 360, protein: 30, fat: 6, carbs: 52, rating: 4.6, mood: ['calm', 'spicy'], tags: ['Papeda', 'Ikan', 'Sagu', 'Kuah kuning'], difficulty: 'Medium',
    ing: [['Ikan tongkol atau kakap', 350, 'g'], ['Tepung sagu', 100, 'g'], ['Kunyit', 2, 'cm'], ['Jahe', 2, 'cm'], ['Bawang merah', 4, 'siung'], ['Bawang putih', 2, 'siung'], ['Serai', 1, 'batang'], ['Jeruk nipis', 2, 'pcs'], ['Tomat', 1, 'pcs'], ['Cabai rawit', 3, 'pcs'], ['Daun kemangi', 1, 'genggam'], ['Air', 700, 'ml']],
    steps: ['Buat kuah|Haluskan bawang, kunyit, dan jahe. Tumis bersama serai lalu tambahkan air dan didihkan.|8', 'Masak ikan|Masukkan ikan, tomat, dan cabai. Masak sampai ikan matang, beri jeruk nipis dan kemangi.|12', 'Buat papeda|Larutkan sagu dalam 100 ml air dingin. Tuang 300 ml air mendidih sambil diaduk cepat sampai bening dan kental seperti lem.|3', 'Sajikan|Ambil papeda dengan sendok, siram kuah kuning dan ikan.|'],
    tip: 'Papeda harus disajikan selagi panas. Makan dengan sayur agar seimbang.',
  }),

  // ------------------------------------------------------------------ SELURUH NUSANTARA — MINUMAN
  mk({
    ...N, id: 'jamu-kunyit-asam', title: 'Jamu Kunyit Asam', category: 'Drinks', emoji: '🧡', region: 'Jawa', origin: 'Jawa (jamu tradisional)', hydrating: true,
    desc: 'Minuman tradisional dari kunyit dan asam jawa yang segar dan sedikit manis, dengan gula aren secukupnya.',
    time: 20, kcal: 60, protein: 0, fat: 0, carbs: 15, rating: 4.4, baseServings: 2, mood: ['calm', 'fresh'], tags: ['Jamu', 'Kunyit', 'Asam jawa', 'Hydrating'],
    ing: [['Kunyit', 3, 'cm'], ['Asam jawa', 1, 'sdm'], ['Gula aren', 1, 'sdm'], ['Air', 500, 'ml'], ['Daun pandan', 1, 'lembar']],
    steps: ['Rebus|Rebus kunyit yang digeprek, asam jawa, gula aren, dan daun pandan dengan air.|15', 'Saring|Saring dan sajikan hangat atau dingin dengan es.|'],
    tip: 'Jamu bukan pengganti obat. Bila punya sakit maag atau sedang hamil, tanyakan dulu ke dokter sebelum rutin meminumnya.',
  }),
  mk({
    ...N, id: 'beras-kencur', title: 'Beras Kencur', category: 'Drinks', emoji: '🌾', region: 'Jawa', origin: 'Jawa (jamu tradisional)', hydrating: true,
    desc: 'Minuman tradisional hangat dari beras, kencur, dan jahe. Manis lembut dan wangi.',
    time: 20, kcal: 70, protein: 1, fat: 0, carbs: 16, rating: 4.3, baseServings: 2, mood: ['calm'], tags: ['Jamu', 'Kencur', 'Jahe', 'Hydrating'],
    ing: [['Beras', 3, 'sdm'], ['Kencur', 3, 'cm'], ['Jahe', 1, 'cm'], ['Gula aren', 1, 'sdm'], ['Air', 500, 'ml'], ['Asam jawa', 1, 'sdt']],
    steps: ['Sangrai dan haluskan|Sangrai beras sebentar, lalu haluskan bersama kencur dan jahe dengan sedikit air.|8', 'Rebus|Masak hasil blenderan dengan air, gula aren, dan asam jawa sampai mendidih.|8', 'Saring|Saring dan sajikan hangat.|'],
  }),
  mk({
    ...N, id: 'es-kelapa-muda-jeruk-nipis', title: 'Es Kelapa Muda Jeruk Nipis', category: 'Drinks', emoji: '🥥', region: 'Seluruh Nusantara', origin: 'Pesisir Nusantara', hydrating: true,
    desc: 'Air dan daging kelapa muda dengan perasan jeruk nipis. Segar alami, tanpa sirup.',
    time: 5, kcal: 110, protein: 1, fat: 4, carbs: 18, rating: 4.6, baseServings: 1, mood: ['fresh', 'quick'], tags: ['Kelapa muda', 'Jeruk nipis', 'Hydrating'],
    ing: [['Kelapa muda', 1, 'pcs'], ['Jeruk nipis', 0.5, 'pcs'], ['Es batu', 1, 'cup']],
    steps: ['Belah kelapa|Belah kelapa, tuang air ke gelas, keruk dagingnya.|', 'Sajikan|Masukkan daging kelapa, perasan jeruk nipis, dan es batu.|'],
    tip: 'Rasa manis alami sudah cukup, tidak perlu menambah gula.',
  }),
  mk({
    ...N, id: 'sari-kedelai', title: 'Sari Kedelai Pandan', category: 'Drinks', emoji: '🥛', region: 'Jawa', origin: 'Jawa (susu kedelai)',
    desc: 'Susu kedelai buatan sendiri dengan harum daun pandan. Sumber protein nabati tanpa laktosa.',
    time: 45, kcal: 120, protein: 9, fat: 5, carbs: 10, rating: 4.4, baseServings: 4, mood: ['calm'], tags: ['Kedelai', 'Pandan', 'Protein nabati'],
    ing: [['Kedelai kering', 100, 'g'], ['Air', 1, 'l'], ['Daun pandan', 2, 'lembar'], ['Gula', 1, 'sdm']],
    steps: ['Rendam|Rendam kedelai 8 jam atau semalaman, lalu buang air rendamannya.|', 'Blender|Blender kedelai dengan 1 liter air lalu saring dengan kain bersih.|5', 'Masak sampai matang|Didihkan sari kedelai bersama pandan sambil diaduk, lalu masak dengan api kecil 15–20 menit. Kedelai harus matang, tidak boleh diminum mentah.|20', 'Sajikan|Beri gula sedikit, sajikan hangat atau dingin.|'],
    tip: 'Kedelai mentah tidak aman dikonsumsi. Pastikan dimasak benar-benar matang.',
  }),
  mk({
    ...N, id: 'es-cincau-hijau', title: 'Es Cincau Hijau Gula Aren', category: 'Drinks', emoji: '🍃', region: 'Jawa', origin: 'Jawa', hydrating: true,
    desc: 'Cincau hijau dengan sirup gula aren encer dan es. Segar, tinggi air, dan hanya sedikit manis.',
    time: 10, kcal: 80, protein: 1, fat: 0, carbs: 19, rating: 4.2, baseServings: 1, mood: ['fresh', 'quick'], tags: ['Cincau', 'Gula aren', 'Hydrating'],
    ing: [['Cincau hijau', 100, 'g'], ['Gula aren', 1, 'sdm'], ['Air', 200, 'ml'], ['Es batu', 1, 'cup']],
    steps: ['Larutkan gula|Larutkan gula aren dengan air hangat, dinginkan.|2', 'Sajikan|Potong cincau, masukkan ke gelas, tuang larutan gula aren dan es.|'],
  }),
];

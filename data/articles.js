// Konten artikel kesehatan. Angka dan klaim diambil dari sumber resmi (lihat `sources` tiap artikel).
// Bahasa sengaja dibuat sederhana supaya mudah dipahami semua usia.
//
// Tipe blok: h (judul), p (paragraf), ul (daftar), ol (langkah bernomor), table, callout (tone: info | warn),
//            tiles (kartu angka besar), plate (ilustrasi piring), calc (kalkulator hidrasi)
export const ARTICLE_CATEGORIES = ['Hidrasi', 'Gizi seimbang', 'Gula-garam-lemak', 'Lansia', 'Belanja cerdas', 'Pangan lokal'];

export const articles = [
  // ------------------------------------------------------------------ 1. AIR
  {
    id: 'water-hydration',
    emoji: '💧',
    category: 'Hidrasi',
    audience: 'Semua usia',
    title: 'Kenapa tubuh butuh air, dan berapa yang sebenarnya kamu perlukan?',
    short: 'Kebutuhan air tiap orang berbeda. Air juga datang dari makanan, dan minum berlebihan bisa berbahaya.',
    meta: '6 menit baca · Hidrasi',
    keywords: 'air minum dehidrasi cairan haus hiponatremia keracunan air',
    summary: [
      'Tubuh butuh air untuk menjaga suhu, fokus, dan keseimbangan cairan.',
      'Tidak ada satu angka untuk semua orang. Acuan dewasa sehat: sekitar 2,0–2,7 L (wanita) dan 2,5–3,7 L (pria) per hari, dari minuman DAN makanan.',
      'Sekitar 20% air datang dari makanan. Minum terlalu banyak sekaligus juga berbahaya.',
    ],
    blocks: [
      { t: 'h', text: 'Kenapa tubuh kita butuh air' },
      { t: 'p', text: 'Air adalah komponen utama tubuh dan penting untuk kehidupan. Menurut European Food Safety Authority (EFSA), air membentuk sekitar 60% berat badan pria dewasa, 50–55% pada wanita, dan hingga 75% pada bayi baru lahir.' },
      { t: 'p', text: 'Air menjaga fungsi fisik dan kognitif tetap normal serta membantu mengatur suhu tubuh. Tubuh terus kehilangan air lewat urin, keringat, napas, kulit, dan feses, jadi yang dijaga adalah keseimbangan antara air yang masuk dan yang keluar.' },

      { t: 'h', text: 'Kenapa kebutuhan air tiap orang berbeda' },
      { t: 'p', text: 'Tidak ada satu angka yang cocok untuk semua orang. Kebutuhan berubah sepanjang usia dan berbeda antara pria dan wanita. Selain itu:' },
      { t: 'ul', items: [
        'Aktivitas fisik: makin banyak berkeringat, makin banyak air yang hilang.',
        'Cuaca dan tempat tinggal: suhu panas, kelembapan, dan ketinggian memengaruhi kebutuhan. Indonesia yang tropis membuat kita lebih mudah berkeringat.',
        'Kondisi tubuh: demam, diare, muntah, kehamilan, dan menyusui dapat menambah kebutuhan.',
        'Obat dan penyakit: sebagian obat dan penyakit (misalnya penyakit ginjal) mengubah cara tubuh mengelola air.',
      ] },

      { t: 'h', text: 'Berapa angka acuannya?' },
      { t: 'p', text: 'Di Indonesia, Kementerian Kesehatan memasukkan kecukupan air ke dalam Angka Kecukupan Gizi (Permenkes No. 28 Tahun 2019). Angkanya dibedakan menurut usia dan jenis kelamin, dan tabel lengkapnya ada di Lampiran I peraturan itu. Sebagai pembanding, dua lembaga internasional menetapkan asupan total air, yaitu dari minuman dan makanan sekaligus:' },
      { t: 'table', rows: [
        ['Rujukan', 'Pria dewasa', 'Wanita dewasa'],
        ['EFSA (Eropa)', '± 2,5 L', '± 2,0 L'],
        ['National Academies (AS/Kanada), usia 19–30', '3,7 L', '2,7 L'],
      ] },
      { t: 'p', text: 'Angka AS lebih tinggi karena ditetapkan dari median asupan orang sehat dalam survei. Keduanya disebut Adequate Intake: perkiraan jumlah yang cukup, bukan target yang harus dipenuhi persis. Banyak pedoman gizi nasional di Eropa menyebut sekitar 1,5–2 L cairan per hari. Tidak ada angka resmi tunggal untuk air putih saja.' },
      { t: 'callout', tone: 'info', text: 'Untuk orang sehat, National Academies menyimpulkan bahwa rasa haus dan kebiasaan minum saat makan umumnya cukup untuk menjaga hidrasi. Orang yang sangat aktif dan terus terpapar cuaca panas bisa membutuhkan 6 L air total atau lebih per hari.' },
      { t: 'calc' },

      { t: 'h', text: 'Air tidak hanya dari air putih' },
      { t: 'p', text: 'Pada pola makan rata-rata, sekitar 80% asupan air berasal dari air minum dan minuman, dan sekitar 20% dari makanan.' },
      { t: 'ul', items: [
        'Minuman: teh, kopi, soda, dan jus mengandung air 85–100% (basis data EuroFIR). National Academies juga menghitung minuman berkafein sebagai bagian dari asupan total.',
        'Buah: semangka, stroberi, dan melon terdiri dari sekitar 90–100% air.',
        'Sayur: timun, selada, paprika, seledri, tomat, dan zukini sekitar 90–100% air.',
        'Susu dan susu nabati: sekitar 90–100% air.',
        'Makanan berkuah: sup sayur yang lebih banyak kaldu daripada santan ikut dihitung.',
      ] },
      { t: 'p', text: 'Karena itu salad dan minuman segar di aplikasi ini ditandai 💧. Tetap perhatikan gula tambahan: lembaga kesehatan publik menganjurkan air sebagai pengganti minuman manis untuk mengurangi risiko kelebihan berat badan.' },

      { t: 'h', text: 'Apakah kebanyakan minum air berbahaya?' },
      { t: 'p', text: 'Ya, meski jarang terjadi pada orang sehat. Ginjal sehat dapat membuang 20–28 L air per hari, tetapi hanya sekitar 0,8–1,0 L per jam. Jika minum lebih cepat dari itu, kadar natrium dalam darah terencerkan (hiponatremia, natrium di bawah 135 mmol/L) dan sel, termasuk sel otak, membengkak.' },
      { t: 'p', text: 'Gejala awal berupa mual, kembung, sakit kepala, dan rasa lelah atau mengantuk. Gejala berat meliputi kebingungan, kejang, dan koma, dan bisa berakibat fatal. Gejalanya dapat mirip dehidrasi, jadi penilaian yang tepat penting.' },
      { t: 'p', text: 'Risiko lebih tinggi pada:' },
      { t: 'ul', items: [
        'Atlet ketahanan (misalnya maraton) atau latihan fisik berat yang minum banyak tanpa mengganti elektrolit.',
        'Penderita penyakit ginjal atau kondisi lain yang membuat tubuh menahan air.',
        'Pengguna obat tertentu, seperti antidepresan, antipsikotik, diuretik, dan antiinflamasi nonsteroid (NSAID).',
        'Bayi di bawah 1 tahun, yang mudah kelebihan air.',
      ] },
      { t: 'callout', tone: 'warn', text: 'Aturan praktis: minum saat haus, berhenti setelah hausmu hilang, dan hindari lebih dari sekitar 1 liter per jam. Jika urinmu sama sekali tidak berwarna dan muncul gejala di atas, hentikan minum dan cari bantuan medis.' },

      { t: 'h', text: 'Ringkasnya' },
      { t: 'ul', items: [
        'Kebutuhan air bersifat individual: usia, jenis kelamin, aktivitas, cuaca, dan kondisi kesehatan memengaruhinya.',
        'Acuan total air (makanan + minuman) untuk orang dewasa sehat: sekitar 2,0–2,7 L untuk wanita dan 2,5–3,7 L untuk pria, tergantung rujukan.',
        'Sekitar 20% air datang dari makanan, jadi salad, buah, dan sup ikut menghidrasi.',
        'Minum berlebihan dalam waktu singkat bisa berbahaya. Ikuti rasa haus.',
      ] },
      { t: 'callout', tone: 'info', text: 'Artikel ini informasi umum, bukan pengganti nasihat dokter. Jika kamu punya penyakit ginjal, jantung, atau hati, rutin minum obat, sedang hamil atau menyusui, atau merawat bayi, tanyakan kebutuhan cairanmu ke tenaga kesehatan.' },
    ],
    sources: [
      { name: 'Permenkes No. 28 Tahun 2019 tentang Angka Kecukupan Gizi', url: 'https://peraturan.bpk.go.id/Details/138621' },
      { name: 'EFSA via EC Knowledge4Policy: Water', url: 'https://knowledge4policy.ec.europa.eu/node/11283_en' },
      { name: 'EFSA podcast "Thirsty work" (nilai acuan air)', url: 'https://www.efsa.europa.eu/bg/node/17711' },
      { name: 'National Academies: Dietary Reference Intakes for Water, Potassium, Sodium, Chloride, and Sulfate (bab Water)', url: 'https://www.nationalacademies.org/read/10925/chapter/6' },
      { name: 'National Academies news release (2004)', url: 'https://nationalacademies.org/news/2004/02/report-sets-dietary-intake-levels-for-water-salt-and-potassium-to-maintain-health-and-reduce-chronic-disease-risk' },
      { name: 'Cleveland Clinic: Water Intoxication', url: 'https://my.clevelandclinic.org/health/articles/water-intoxication' },
      { name: 'Medical News Today: Water intoxication', url: 'https://www.medicalnewstoday.com/articles/318619.php' },
      { name: 'Nike Nutrition: Hydrating foods (Sydney Greene, RD)', url: 'https://www.nike.com/jp/en/a/foods-for-hydration' },
    ],
  },

  // ------------------------------------------------------------------ 2. ISI PIRINGKU
  {
    id: 'isi-piringku',
    emoji: '🍽️',
    category: 'Gizi seimbang',
    audience: 'Semua usia',
    title: 'Isi Piringku: cara paling mudah menyusun makanan sehat',
    short: 'Tidak perlu hitung kalori. Cukup lihat piringmu: setengahnya sayur dan buah.',
    meta: '4 menit baca · Gizi seimbang',
    keywords: 'isi piringku gizi seimbang porsi sayur buah lauk nasi kemenkes 4 sehat 5 sempurna',
    summary: [
      'Isi Piringku adalah pedoman Kemenkes pengganti "4 Sehat 5 Sempurna".',
      'Kira-kira setengah piring diisi sayur dan buah (sayur lebih banyak), setengahnya lagi makanan pokok dan lauk-pauk.',
      'Air putih jadi minuman utama, batasi minuman manis, dan tetap aktif bergerak.',
    ],
    blocks: [
      { t: 'h', text: 'Apa itu Isi Piringku?' },
      { t: 'p', text: 'Isi Piringku adalah pedoman gizi seimbang dari Kementerian Kesehatan yang menggantikan slogan lama "4 Sehat 5 Sempurna". Idenya sederhana: kamu tidak perlu menimbang makanan, cukup membayangkan piring makanmu terbagi menjadi beberapa bagian.' },
      { t: 'plate' },
      { t: 'p', text: 'Gambar di atas hanya gambaran proporsi, bukan takaran gram. Intinya:' },
      { t: 'ul', items: [
        'Sekitar setengah piring: sayur dan buah, dengan sayur lebih banyak daripada buah.',
        'Setengah piring lainnya: makanan pokok dan lauk-pauk, dengan makanan pokok lebih banyak daripada lauk.',
      ] },

      { t: 'h', text: 'Contoh makanan di tiap bagian' },
      { t: 'ul', items: [
        'Makanan pokok: nasi, jagung, singkong, ubi, kentang, atau roti gandum.',
        'Lauk-pauk: ikan, ayam, telur, tempe, tahu, dan kacang-kacangan.',
        'Sayur: bayam, kangkung, sawi, buncis, wortel, kol, labu, timun.',
        'Buah: pisang, pepaya, jeruk, mangga, semangka, jambu.',
      ] },
      { t: 'callout', tone: 'info', text: 'Variasi itu penting. Ganti-ganti jenis lauk dan warna sayur dari hari ke hari supaya tubuh mendapat banyak jenis zat gizi.' },

      { t: 'h', text: 'Pesan lain dari Isi Piringku' },
      { t: 'ol', items: [
        'Cuci tangan pakai sabun sebelum makan.',
        'Minum air putih yang cukup, dan jadikan air putih sebagai minuman utama.',
        'Batasi minuman manis.',
        'Baca label pangan pada makanan kemasan.',
        'Lakukan aktivitas fisik secara rutin.',
      ] },

      { t: 'h', text: 'Cara mencobanya hari ini' },
      { t: 'p', text: 'Mulai dari satu kali makan saja. Sebelum menyendok nasi, ambil sayur dulu sampai hampir setengah piring. Lalu tambahkan lauk, baru nasi. Resep di aplikasi ini bisa kamu pakai sebagai teman: cari yang ada label sayur, ikan, atau tempe.' },
      { t: 'callout', tone: 'info', text: 'Pedoman ini untuk orang sehat pada umumnya. Jika kamu punya diabetes, penyakit ginjal, atau kondisi khusus lain, tanyakan pembagian porsi ke ahli gizi atau dokter.' },
    ],
    sources: [
      { name: 'Kemenkes: Kemenkes pecahkan rekor dunia Isi Piringku', url: 'https://kemkes.go.id/id/kemenkes-pecahkan-rekor-dunia-isi-piringku' },
      { name: 'Halodoc: Tips atur porsi makan sehat Isi Piringku Kemenkes', url: 'https://www.halodoc.com/artikel/tips-atur-porsi-makan-sehat-isi-piringku-kemenkes' },
    ],
  },

  // ------------------------------------------------------------------ 3. GGL
  {
    id: 'gula-garam-lemak',
    emoji: '🧂',
    category: 'Gula-garam-lemak',
    audience: 'Remaja & dewasa',
    title: 'Gula, garam, dan lemak: berapa batas aman per hari?',
    short: 'Batas dari Kemenkes mudah diingat: 4 sendok makan gula, 1 sendok teh garam, 5 sendok makan minyak.',
    meta: '5 menit baca · Gula, garam, lemak',
    keywords: 'gula garam lemak ggl diabetes hipertensi natrium minuman manis kemasan',
    summary: [
      'Batas Kemenkes per orang per hari: gula 50 g, garam 5 g, lemak 67 g.',
      'Yang dihitung bukan hanya yang kamu tambahkan ke masakan, tapi juga yang sudah ada di makanan dan minuman kemasan.',
      'WHO punya batas serupa: garam kurang dari 5 g per hari dan gula bebas kurang dari 10% energi.',
    ],
    blocks: [
      { t: 'h', text: 'Batas yang dianjurkan Kemenkes' },
      { t: 'p', text: 'Kementerian Kesehatan menyebut batas konsumsi gula, garam, dan lemak (GGL) per orang per hari seperti ini:' },
      { t: 'tiles', items: [
        { big: '50 g', label: 'Gula', sub: '≈ 4 sendok makan' },
        { big: '5 g', label: 'Garam', sub: '≈ 1 sendok teh (2.000 mg natrium)' },
        { big: '67 g', label: 'Lemak', sub: '≈ 5 sendok makan minyak goreng' },
      ] },
      { t: 'p', text: 'Alasannya: konsumsi gula, garam, dan lemak berlebihan meningkatkan risiko penyakit tidak menular seperti tekanan darah tinggi, diabetes, dan penyakit jantung. Kelebihan berat badan (obesitas) juga menjadi faktor risikonya.' },

      { t: 'h', text: 'Jangan lupa: GGL juga "bersembunyi"' },
      { t: 'p', text: 'Batas di atas dihitung dari SEMUA yang kamu makan dan minum dalam sehari, bukan hanya gula dan garam yang kamu tambahkan sendiri. Tempat bersembunyinya antara lain:' },
      { t: 'ul', items: [
        'Minuman manis kemasan, teh botol, kopi susu kekinian, dan minuman sachet.',
        'Kecap, saus, dan bumbu instan.',
        'Mi instan dan makanan olahan lain, yang biasanya tinggi natrium.',
        'Gorengan dan makanan yang digoreng dengan banyak minyak.',
      ] },
      { t: 'callout', tone: 'warn', text: 'Minuman manis ukuran besar bisa memakai sebagian besar jatah gula harianmu hanya dalam satu botol. Cek label di bagian "gula" sebelum membeli.' },

      { t: 'h', text: 'Pembanding dari WHO' },
      { t: 'table', rows: [
        ['Zat', 'Anjuran WHO untuk dewasa'],
        ['Garam', 'Kurang dari 5 g per hari (setara 2 g natrium)'],
        ['Gula bebas', 'Kurang dari 10% total energi harian (kurang dari 5% memberi manfaat tambahan)'],
        ['Lemak jenuh', 'Tidak lebih dari 10% total energi'],
        ['Lemak trans', 'Tidak lebih dari 1% total energi'],
      ] },
      { t: 'p', text: 'Gula bebas adalah gula yang ditambahkan ke makanan atau minuman, ditambah gula alami dalam madu, sirup, dan jus buah. Gula dalam buah utuh tidak termasuk.' },

      { t: 'h', text: 'Lima langkah kecil yang realistis' },
      { t: 'ol', items: [
        'Kurangi gula di teh dan kopi sedikit demi sedikit, sampai lidah terbiasa.',
        'Jadikan air putih, infused water, atau minuman di tab Resep (kategori Drinks) sebagai pilihan utama.',
        'Cicipi dulu sebelum menambah garam atau kecap.',
        'Pakai bumbu segar seperti jahe, kunyit, serai, bawang, dan jeruk nipis untuk menambah rasa.',
        'Pilih memasak dengan cara dikukus, direbus, dipepes, atau dipanggang daripada digoreng.',
      ] },
      { t: 'callout', tone: 'info', text: 'Jika kamu punya diabetes, tekanan darah tinggi, atau penyakit ginjal, ikuti batas yang diberikan dokter atau ahli gizimu. Angka di sini adalah batas umum untuk orang sehat.' },
    ],
    sources: [
      { name: 'Kemenkes: Cegah meningkatnya diabetes, jangan berlebihan konsumsi gula, garam, lemak', url: 'https://www.kemkes.go.id/id/cegah-meningkatnya-diabetes-jangan-berlebihan-konsumsi-gula-garam-lemak' },
      { name: 'WHO: Healthy diet fact sheet', url: 'https://www.who.int/news-room/fact-sheets/detail/healthy-diet' },
    ],
  },

  // ------------------------------------------------------------------ 4. SAYUR BUAH
  {
    id: 'sayur-buah',
    emoji: '🥦',
    category: 'Gizi seimbang',
    audience: 'Semua usia',
    title: 'Sayur dan buah: seberapa banyak, dan apa yang dihitung?',
    short: 'WHO menganjurkan minimal 400 gram sehari. Ubi, singkong, dan kentang tidak dihitung.',
    meta: '3 menit baca · Gizi seimbang',
    keywords: 'sayur buah serat 400 gram who porsi singkong kentang ubi',
    summary: [
      'WHO menganjurkan minimal 400 gram buah dan sayur per hari (untuk usia di atas 10 tahun).',
      'Kentang, ubi, singkong, dan umbi bertepung lain tidak dihitung sebagai sayur atau buah.',
      'Pilih yang warna-warni dan yang sedang musim, supaya lebih segar dan terjangkau.',
    ],
    blocks: [
      { t: 'h', text: 'Angka yang perlu diingat' },
      { t: 'p', text: 'World Health Organization (WHO) menganjurkan makan paling sedikit 400 gram buah dan sayur per hari untuk orang berusia di atas 10 tahun. Angka ini kira-kira sama dengan beberapa porsi sedang sayur dan buah yang dibagi sepanjang hari.' },
      { t: 'tiles', items: [
        { big: '400 g', label: 'Minimal per hari', sub: 'buah + sayur, usia di atas 10 tahun' },
      ] },
      { t: 'callout', tone: 'info', text: 'Menurut WHO, kentang, ubi jalar, singkong, dan umbi bertepung lain tidak dihitung sebagai buah atau sayur. Mereka termasuk makanan pokok.' },

      { t: 'h', text: 'Cara mudah mencapainya' },
      { t: 'ul', items: [
        'Sarapan: tambah irisan pisang atau pepaya, atau minum smoothie dari resep di aplikasi ini.',
        'Makan siang dan malam: isi hampir setengah piring dengan sayur (lihat artikel Isi Piringku).',
        'Camilan: ganti gorengan dengan potongan buah, timun, atau wortel.',
        'Pilih beragam warna: hijau (bayam, kangkung), oranye (wortel, labu), merah (tomat), ungu (terong).',
      ] },

      { t: 'h', text: 'Tips hemat' },
      { t: 'ul', items: [
        'Beli yang sedang musim di pasar tradisional. Biasanya lebih segar dan lebih murah.',
        'Sayur daun seperti kangkung, bayam, dan sawi murah dan cepat dimasak.',
        'Pakai fitur peta di aplikasi ini untuk mencari pasar atau toko sayur terdekat.',
      ] },
      { t: 'callout', tone: 'warn', text: 'Jika kamu minum obat pengencer darah, punya penyakit ginjal, atau diet khusus, tanyakan dulu ke dokter sebelum mengubah banyak jenis sayur atau buah yang kamu makan.' },
    ],
    sources: [
      { name: 'WHO: Healthy diet fact sheet', url: 'https://www.who.int/news-room/fact-sheets/detail/healthy-diet' },
      { name: 'Kemenkes: Isi Piringku', url: 'https://kemkes.go.id/id/kemenkes-pecahkan-rekor-dunia-isi-piringku' },
    ],
  },

  // ------------------------------------------------------------------ 5. LANSIA
  {
    id: 'hidrasi-lansia',
    emoji: '🧓',
    category: 'Lansia',
    audience: 'Lansia & keluarga',
    title: 'Kenapa lansia lebih mudah dehidrasi, dan cara membantunya',
    short: 'Rasa haus melemah seiring usia. Kenali alasannya dan buat kebiasaan minum yang mudah.',
    meta: '4 menit baca · Lansia',
    keywords: 'lansia orang tua dehidrasi haus ginjal obat diuretik kakek nenek',
    summary: [
      'Seiring usia, rasa haus melemah, jadi lansia bisa kekurangan cairan tanpa merasa haus.',
      'Penyebab lain: ginjal, jumlah air tubuh yang menurun, dan obat tertentu.',
      'Bantu dengan botol minum dekat tangan, makanan kaya air, dan rutinitas minum.',
    ],
    blocks: [
      { t: 'p', text: 'Artikel ini ditulis untuk lansia dan keluarga yang merawat mereka. Kalau kamu muda, bagikan ke kakek, nenek, atau orang tuamu.' },
      { t: 'h', text: 'Kenapa lansia lebih mudah dehidrasi' },
      { t: 'ul', items: [
        'Rasa haus melemah. Pada sebuah penelitian, lansia sehat yang 24 jam tidak minum melaporkan rasa haus dan mulut kering lebih sedikit daripada orang muda.',
        'Fungsi ginjal bisa menurun, sehingga lebih sering buang air kecil dan cairan lebih banyak terbuang.',
        'Cairan di tubuh lebih sedikit. Otot menyimpan air, dan massa otot berkurang seiring usia.',
        'Beberapa obat meningkatkan urin, misalnya obat darah tinggi jenis diuretik dan sebagian obat diabetes.',
      ] },
      { t: 'p', text: 'Penyakit kronis seperti penyakit jantung dan diabetes, kesulitan bergerak sehingga malas mengambil minum, dan kemampuan mengatur suhu tubuh yang menurun juga ikut berperan.' },

      { t: 'h', text: 'Cara praktis membantu' },
      { t: 'ul', items: [
        'Taruh botol atau gelas minum di dekat tempat duduk, jangan di dapur yang jauh.',
        'Buat rutinitas: minum segelas setelah bangun tidur, setelah ke kamar mandi, dan saat minum obat.',
        'Tambahkan makanan kaya air: semangka, timun, stroberi, dan sup bening atau kaldu (perhatikan batas garam).',
        'Buat air lebih menarik dengan irisan buah atau daun mint. Lihat resep Cucumber Mint Infused Water.',
        'Sedotan yang bisa dipakai ulang membuat sebagian orang jadi lebih banyak minum.',
      ] },
      { t: 'callout', tone: 'warn', text: 'Jangan memaksa minum sangat banyak sekaligus. Lansia dengan penyakit jantung, ginjal, atau hati sering diberi batasan cairan oleh dokter. Ikuti anjuran dokter, dan hubungi tenaga kesehatan jika ada tanda bingung, sangat lemas, atau hampir tidak buang air kecil.' },

      { t: 'h', text: 'Soal gizi lain' },
      { t: 'p', text: 'Pilih makanan yang lunak dan mudah dikunyah seperti tempe kukus, ikan pepes, sup sayur, dan bubur sayur. Pakai bumbu segar untuk rasa agar tidak mudah menambah garam. Lihat resep dengan label Nusantara di tab Resep.' },
    ],
    sources: [
      { name: 'UCLA Health: Hydration and older adults, why water matters more as you age', url: 'https://www.uclahealth.org/news/article/hydration-and-older-adults-why-water-matters-more-you-age' },
      { name: 'Cleveland Clinic: Dehydration, an often overlooked health risk for seniors', url: 'https://health.clevelandclinic.org/drink-up-dehydration-is-an-often-overlooked-health-risk-for-seniors/' },
      { name: 'Kemenkes: Cegah diabetes, batasi gula, garam, lemak', url: 'https://www.kemkes.go.id/id/cegah-meningkatnya-diabetes-jangan-berlebihan-konsumsi-gula-garam-lemak' },
    ],
  },

  // ------------------------------------------------------------------ 6. LABEL
  {
    id: 'baca-label-gizi',
    emoji: '🏷️',
    category: 'Belanja cerdas',
    audience: 'Remaja & dewasa',
    title: 'Cara membaca label gizi di kemasan dalam 1 menit',
    short: 'Tiga hal yang harus dicek: jumlah sajian, %AKG, dan urutan komposisi.',
    meta: '3 menit baca · Belanja cerdas',
    keywords: 'label gizi kemasan nilai gizi akg takaran saji komposisi belanja',
    summary: [
      'Angka di label berlaku untuk satu sajian, bukan satu kemasan.',
      'Gunakan %AKG untuk membandingkan produk. Pilih gula, lemak, dan natrium yang rendah.',
      'Komposisi diurutkan dari bahan paling banyak ke paling sedikit.',
    ],
    blocks: [
      { t: 'p', text: 'Label "Informasi Nilai Gizi" di belakang kemasan membantu kita memilih makanan yang lebih sehat. Ini cara membacanya, langkah demi langkah.' },
      { t: 'ol', items: [
        'Lihat "sajian per kemasan". Angka gizi berlaku untuk satu sajian. Kalau tertulis 4 sajian per kemasan dan kamu menghabiskan satu bungkus, kalikan semua angka dengan 4.',
        'Lihat energi (kkal) per sajian. Sebagai patokan, label biasanya memakai kebutuhan harian rujukan 2.000 kkal.',
        'Lihat %AKG. Persentase ini membandingkan isi produk dengan kebutuhan harian. Untuk lemak, gula, dan natrium, pilih yang kecil, sekitar kurang dari 5% AKG. Untuk zat gizi yang kita perlukan seperti kalsium atau vitamin C, yang sekitar 20% AKG atau lebih lebih baik.',
        'Baca daftar komposisi. Bahan ditulis dari jumlah terbanyak ke paling sedikit. Kalau gula atau minyak ada di urutan awal, produknya banyak mengandung itu.',
        'Cari yang perlu dibatasi: lemak jenuh, lemak trans, gula tambahan, dan garam (natrium).',
      ] },
      { t: 'callout', tone: 'info', text: 'Gula punya banyak nama di komposisi, misalnya sirup glukosa, fruktosa, dekstrosa, dan sukrosa. Kalau ada beberapa nama gula, jumlah totalnya bisa besar.' },
      { t: 'h', text: 'Hubungkan dengan batas harian' },
      { t: 'p', text: 'Ingat batas dari Kemenkes: gula 50 g, garam 5 g (2.000 mg natrium), dan lemak 67 g per hari. Kalau satu produk sudah menyumbang banyak dari batas itu, imbangi dengan makanan segar di sisa hari. Baca artikel "Gula, garam, dan lemak" untuk lengkapnya.' },
      { t: 'callout', tone: 'warn', text: 'Klaim di depan kemasan seperti "rendah lemak" atau "alami" tidak selalu berarti sehat secara keseluruhan. Selalu cek label gizi di belakang.' },
    ],
    sources: [
      { name: 'Hello Sehat: Cara membaca label informasi nilai gizi pada kemasan makanan', url: 'https://hellosehat.com/hidup-sehat/cara-membaca-label-informasi-nilai-gizi-pada-kemasan-makanan/' },
      { name: 'Kemenkes: Batas konsumsi gula, garam, lemak', url: 'https://www.kemkes.go.id/id/cegah-meningkatnya-diabetes-jangan-berlebihan-konsumsi-gula-garam-lemak' },
    ],
  },

  // ------------------------------------------------------------------ 7. PANGAN LOKAL
  {
    id: 'pangan-lokal',
    emoji: '🌿',
    category: 'Pangan lokal',
    audience: 'Semua usia',
    title: 'Makan sehat tidak harus mahal: kekuatan tempe dan pangan lokal',
    short: 'Tempe, ikan, sayur daun, dan umbi lokal adalah sumber gizi yang terjangkau.',
    meta: '4 menit baca · Pangan lokal',
    keywords: 'tempe pangan lokal protein nabati murah nusantara daerah warung pasar',
    summary: [
      'Makan sehat tidak harus pakai bahan impor. Banyak pangan lokal bergizi dan terjangkau.',
      'Tempe mengandung sekitar 20,8 g protein per 100 g (mentah, data TKPI 2017).',
      'Menu daerah seperti pepes, pecel, urap, dan kuah kuning bisa jadi pilihan sehat bila dimasak tepat.',
    ],
    blocks: [
      { t: 'h', text: 'Tempe: lauk murah yang kaya gizi' },
      { t: 'p', text: 'Tempe dibuat dari kedelai yang difermentasi. Menurut laporan detikHealth, "Budaya Tempe" masuk daftar Warisan Budaya Takbenda UNESCO pada 2 Desember 2026. Dari sisi gizi, data Tabel Komposisi Pangan Indonesia (TKPI 2017) untuk 100 gram tempe kedelai murni mentah menyebut:' },
      { t: 'table', rows: [
        ['Zat gizi (per 100 g)', 'Jumlah'],
        ['Energi', '201 kkal'],
        ['Protein', '20,8 g'],
        ['Lemak', '8,8 g'],
        ['Karbohidrat', '13,5 g'],
        ['Serat', '1,4 g'],
        ['Kalsium', '155 mg'],
        ['Zat besi', '4 mg'],
      ] },
      { t: 'p', text: 'Fermentasi membuat tempe lebih mudah dicerna. Cara masak yang sehat: dikukus, dipanggang, atau ditumis dengan sedikit minyak, bukan digoreng banyak minyak.' },

      { t: 'h', text: 'Menu daerah yang bisa jadi pilihan sehat' },
      { t: 'ul', items: [
        'Jawa: pecel, urap, gado-gado, sayur bening, dan pepes.',
        'Sunda: pepes ikan, karedok, dan lalapan.',
        'Sumatra: ikan asam pedas dan sayur daun ubi tumbuk.',
        'Bali dan Nusa Tenggara: plecing kangkung dan urab sayur.',
        'Sulawesi: sup ikan kuah bening dan kapurung.',
        'Maluku dan Papua: ikan kuah kuning dengan papeda.',
      ] },
      { t: 'callout', tone: 'warn', text: 'Menu daerah bisa tinggi garam atau santan kalau dimasak berlebihan. Kurangi kecap dan garam, pakai santan encer, dan perbanyak sayur. Lihat resep Nusantara di aplikasi ini yang sudah dibuat lebih ringan.' },

      { t: 'h', text: 'Tips belanja lokal' },
      { t: 'ul', items: [
        'Pasar tradisional biasanya jadi tempat terbaik untuk sayur segar, tempe, tahu, dan ikan.',
        'Pilih ikan lokal yang tersedia di daerahmu, seperti tongkol, kembung, nila, atau bandeng.',
        'Buka tab Peta untuk menemukan pasar dan toko bahan terdekat dari lokasimu.',
      ] },
    ],
    sources: [
      { name: 'detikHealth: Tempe jadi warisan budaya UNESCO, ini keunggulan nutrisinya', url: 'https://health.detik.com/diet/d-8783968/tempe-jadi-warisan-budaya-unesco-ini-keunggulan-nutrisinya' },
      { name: 'Kemenkes: Isi Piringku', url: 'https://kemkes.go.id/id/kemenkes-pecahkan-rekor-dunia-isi-piringku' },
    ],
  },
];

export const articleById = (id) => articles.find((a) => a.id === id) || articles[0];

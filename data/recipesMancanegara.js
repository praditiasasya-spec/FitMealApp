import { mk } from './recipeFactory';

// Angka gizi adalah perkiraan per porsi.
export const mancanegara = [
  mk({
    cuisine: 'Dunia', id: 'tom-yum', title: 'Tom Yum Udang', category: 'Dinner', emoji: '🍤', region: 'Asia', origin: 'Thailand',
    time: 25, kcal: 180, protein: 20, fat: 5, carbs: 12, mood: ['fresh'], tags: ['Thailand'], desc: 'Sup asam pedas yang harum serai.',
    ing: [['Udang', 200, 'g'], ['Jamur', 100, 'g'], ['Serai', 2, 'pcs'], ['Jeruk nipis', 1, 'pcs'], ['Cabai', 3, 'pcs']],
    steps: ['Kaldu|Rebus air dengan serai dan cabai.|10', 'Masak|Masukkan jamur dan udang sampai matang.|5', 'Bumbui|Matikan api, beri air jeruk nipis.|'],
  }),
  mk({
    cuisine: 'Dunia', id: 'pho-ayam', title: 'Pho Ayam', category: 'Lunch', emoji: '🍜', region: 'Asia', origin: 'Vietnam',
    time: 40, kcal: 350, protein: 25, fat: 6, carbs: 48, mood: ['fresh'], tags: ['Vietnam'], desc: 'Mi beras berkuah bening dengan rempah.',
    ing: [['Dada ayam', 200, 'g'], ['Mi beras', 120, 'g'], ['Jahe', 20, 'g'], ['Tauge', 80, 'g'], ['Daun ketumbar', 10, 'g']],
    steps: ['Kaldu|Rebus ayam dengan jahe.|30', 'Susun|Seduh mi, tata dengan suwiran ayam dan tauge.|', 'Siram|Tuang kuah panas, beri daun ketumbar.|'],
  }),
  mk({
    cuisine: 'Dunia', id: 'ratatouille', title: 'Ratatouille', category: 'Dinner', emoji: '🍆', region: 'Eropa', origin: 'Prancis',
    time: 40, kcal: 170, protein: 4, fat: 9, carbs: 20, mood: ['fresh'], tags: ['Prancis'], desc: 'Tumisan sayur khas Provence.',
    ing: [['Terong', 1, 'pcs'], ['Zucchini', 1, 'pcs'], ['Paprika', 1, 'pcs'], ['Tomat', 3, 'pcs'], ['Minyak zaitun', 1, 'sdm']],
    steps: ['Potong|Potong dadu semua sayur.|', 'Tumis|Tumis terong dan paprika.|8', 'Masak|Masukkan zucchini dan tomat, masak perlahan.|20'],
  }),
  mk({
    cuisine: 'Dunia', id: 'borscht', title: 'Borscht (Sup Bit)', category: 'Lunch', emoji: '🥣', region: 'Eropa', origin: 'Ukraina',
    time: 45, kcal: 160, protein: 5, fat: 4, carbs: 27, mood: ['fresh'], tags: ['Ukraina'], desc: 'Sup bit merah yang kaya sayur.',
    ing: [['Bit', 2, 'pcs'], ['Kubis', 150, 'g'], ['Wortel', 1, 'pcs'], ['Kentang', 1, 'pcs'], ['Bawang bombay', 1, 'pcs']],
    steps: ['Tumis|Tumis bawang bombay dan wortel.|5', 'Rebus|Tambahkan air, bit, kentang, dan kubis.|30', 'Sajikan|Cicipi dan bumbui secukupnya.|'],
  }),
  mk({
    cuisine: 'Dunia', id: 'ceviche', title: 'Ceviche Ikan', category: 'Salad', emoji: '🐟', region: 'Amerika', origin: 'Peru',
    time: 30, kcal: 190, protein: 25, fat: 4, carbs: 12, mood: ['fresh'], tags: ['Peru'], desc: 'Ikan segar berbumbu jeruk nipis. Gunakan ikan khusus konsumsi mentah.',
    ing: [['Ikan kakap segar', 200, 'g'], ['Jeruk nipis', 5, 'pcs'], ['Bawang merah', 3, 'pcs'], ['Cabai', 1, 'pcs'], ['Daun ketumbar', 10, 'g']],
    steps: ['Potong|Potong dadu ikan, iris bawang dan cabai.|', 'Rendam|Rendam dalam air jeruk di kulkas.|15', 'Sajikan|Tambahkan daun ketumbar, sajikan segera.|'],
  }),
  mk({
    cuisine: 'Dunia', id: 'couscous-sayur', title: 'Couscous Sayur', category: 'Lunch', emoji: '🥘', region: 'Timur Tengah & Afrika', origin: 'Maroko',
    time: 25, kcal: 340, protein: 11, fat: 8, carbs: 57, mood: ['fresh'], tags: ['Maroko'], desc: 'Couscous dengan sayur dan kacang arab.',
    ing: [['Couscous', 120, 'g'], ['Kacang arab matang', 100, 'g'], ['Wortel', 1, 'pcs'], ['Zucchini', 1, 'pcs'], ['Minyak zaitun', 1, 'sdm']],
    steps: ['Seduh|Seduh couscous dengan air panas, tutup.|5', 'Tumis|Tumis sayur dan kacang arab.|10', 'Campur|Aduk couscous dengan tumisan.|'],
  }),
  mk({
    cuisine: 'Nusantara', id: 'lawar-nangka', title: 'Lawar Nangka Sehat', category: 'Lunch', emoji: '🍛', region: 'Bali & Nusa Tenggara', origin: 'Bali',
    time: 30, kcal: 210, protein: 6, fat: 9, carbs: 30, mood: ['spicy'], tags: ['Bali'], desc: 'Nangka muda dan kacang panjang berbumbu base genep.',
    ing: [['Nangka muda', 150, 'g'], ['Kacang panjang', 80, 'g'], ['Kelapa parut sangrai', 2, 'sdm'], ['Base genep', 1.5, 'sdm']],
    steps: ['Rebus|Rebus nangka dan kacang panjang sampai empuk.|20', 'Cincang|Cincang halus setelah dingin.|', 'Campur|Aduk dengan base genep yang sudah ditumis dan kelapa.|'],
  }),
];

// Menebak jenis toko yang umumnya menjual sebuah bahan (nama bahan boleh Indonesia atau Inggris).
// group: 'fresh' (pasar / toko sayur & buah, termasuk tempe-tahu) | 'meat' (ikan, daging, telur) | 'supermarket' (bahan kering, susu, bumbu kemasan)
const MEAT = /fish|salmon|tuna|chicken|beef|\begg\b|eggs\b|shrimp|seafood|\bikan\b|\bayam\b|udang|telur|cumi|daging|tongkol|kembung|bandeng|\bpatin\b|\bnila\b|kakap/i;
const FRESH = /tomato|cucumber|lettuce|greens|spinach|mint|basil|herb|lemon|lime|avocado|banana|berr|mango|papaya|pineapple|watermelon|melon|apple|onion|garlic|ginger|pepper|chili|carrot|cabbage|bok|scallion|mushroom|potato|jackfruit|kale|orange|coconut water|sprout|bean sprouts|cherry|tempe|tahu|bayam|kangkung|kemangi|tauge|kecambah|timun|tomat|cabai|cabe|bawang|jahe|kunyit|kencur|serai|lengkuas|daun|kol\b|wortel|buncis|kacang panjang|labu|terong|jeruk|pepaya|nanas|kelapa|pisang|mangga|singkong|ubi|jagung|pare|peterseli|paprika|selada|alpukat|cincau|jamur|kentang|seledri|melon|mint|zaitun/i;

// Produk olahan/kemasan: selalu masuk supermarket, walau namanya memuat kata ikan/ayam (mis. kecap ikan, kaldu ayam).
const PACKED = /kecap|saus|sauce|pasta|miso|dashi|kaldu|tepung|gula|garam|cuka|minyak|oil|rice paper|kulit|bulgur|lentil|kacang hitam|kacang putih|kacang arab|kedelai kering|beras|soun|bihun|noodle|asam jawa|tahini|selai|gochujang|yoghurt|yogurt|keju|cheese|oregano|bubuk|kayu manis|cengkih|pala\b|jintan|terasi|santan|wijen|zaitun|olive|kalengan|canned/i;
export const isPlain = (name = '') => /^(air|water|cold water|es batu|ice)\b/i.test(name.trim());

export const ingredientGroup = (name = '') => {
  if (PACKED.test(name)) return 'supermarket';
  if (MEAT.test(name)) return 'meat';
  if (FRESH.test(name)) return 'fresh';
  return 'supermarket';
};

export const GROUP_LABEL = {
  fresh: 'Pasar / toko sayur & buah',
  meat: 'Toko daging, ikan & telur',
  supermarket: 'Supermarket / minimarket',
};

// Kata kunci untuk pencarian di Google Maps (OpenStreetMap tidak memuat stok barang).
export const GROUP_QUERY = {
  fresh: 'pasar tradisional sayur buah',
  meat: 'toko ikan daging ayam',
  supermarket: 'supermarket',
};

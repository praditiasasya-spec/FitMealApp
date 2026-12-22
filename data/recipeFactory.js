// Pabrik resep bersama (dipakai recipes.js, recipesNusantara.js, recipesDunia.js)
export const img = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`;

// Format langkah: "Judul|Isi langkah|menit timer (opsional)"
export const mk = (o) => ({
  baseServings: 2,
  difficulty: 'Easy',
  rating: 4.5,
  mood: ['calm'],
  tip: null,
  emoji: '🍽️',
  cuisine: 'Umum', // 'Umum' | 'Nusantara' | 'Dunia'
  region: null,
  origin: null,
  ...o,
  image: o.photo ? img(o.photo) : null, // tanpa foto: layar memakai tile emoji
  ingredients: o.ing.map(([name, qty, unit], i) => ({ id: `${o.id}-${i}`, name, qty, unit })),
  steps: o.steps.map((s, i) => {
    const [title, text, min] = s.split('|');
    return { id: i + 1, title, text, minutes: Number(min) || 0 };
  }),
});


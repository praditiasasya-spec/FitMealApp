import { mk } from './recipeFactory';
import { nusantara } from './recipesNusantara';
import { dunia } from './recipesDunia';
import { mancanegara } from './recipesMancanegara';

export const SLOTS = ['Breakfast', 'Lunch', 'Snack', 'Dinner'];

export const CATEGORIES = [
  { key: 'Breakfast', emoji: '🥣' },
  { key: 'Lunch', emoji: '🥗' },
  { key: 'Dinner', emoji: '🍛' },
  { key: 'Snack', emoji: '🍓' },
  { key: 'Salad', emoji: '🥗' },
  { key: 'Drinks', emoji: '🥤' },
];

export const CUISINES = ['Semua', 'Nusantara', 'Dunia'];
export const REGIONS = {
  Nusantara: ['Jawa', 'Sumatra', 'Bali & Nusa Tenggara', 'Kalimantan', 'Sulawesi', 'Maluku & Papua', 'Seluruh Nusantara'],
  Dunia: ['Asia', 'Mediterania', 'Timur Tengah & Afrika', 'Amerika', 'Eropa'],
};

export const MOODS = [
  { key: 'calm', label: 'Calm', icon: 'leaf-outline' },
  { key: 'quick', label: 'Quick', icon: 'time-outline' },
  { key: 'spicy', label: 'Spicy', icon: 'flame-outline' },
  { key: 'fresh', label: 'Fresh', icon: 'water-outline' },
];

export const PANTRY_GRID = [
  { name: 'Salmon', emoji: '🐟' },
  { name: 'Lemon', emoji: '🍋' },
  { name: 'Tomato', emoji: '🍅' },
  { name: 'Cheese', emoji: '🧀' },
  { name: 'Basil', emoji: '🌿' },
  { name: 'Mushroom', emoji: '🍄' },
  { name: 'Pasta', emoji: '🍝' },
  { name: 'Potato', emoji: '🥔' },
];

export const recipes = [
  // ---- Breakfast (urutan penting untuk generator meal plan)
  mk({
    id: 'berry-yogurt-parfait', title: 'Berry Yogurt Parfait', category: 'Breakfast', emoji: '🍓', photo: 'photo-1488477181946-6428a0291777',
    desc: 'A light and refreshing mix of creamy yogurt, fresh berries, and crunchy granola perfect for a quick healthy snack or breakfast.',
    time: 7, kcal: 190, protein: 12, fat: 5, carbs: 28, rating: 4.5, mood: ['quick', 'calm', 'fresh'], tags: ['Yogurt', 'Berries', 'Granola'],
    ing: [['Greek yogurt', 1, 'cup'], ['Mixed berries', 0.5, 'cup'], ['Honey', 1, 'tbsp'], ['Granola', 0.25, 'cup'], ['Chia seeds', 1, 'tsp']],
    steps: ['Layer yogurt|Spoon half of the Greek yogurt into a tall glass.|', 'Add berries|Add a layer of mixed berries and a drizzle of honey.|', 'Top it off|Finish with the remaining yogurt, granola, and chia seeds.|'],
    tip: 'Add the granola right before eating so it stays crunchy.',
  }),
  mk({
    id: 'avocado-toast', title: 'Avocado Toast', category: 'Breakfast', emoji: '🥑', photo: 'photo-1541519227354-08fa5d50c44d',
    desc: 'Crisp sourdough topped with smashed avocado, a soft egg and chili flakes.',
    time: 10, kcal: 134, protein: 12.4, fat: 14.6, carbs: 11.9, rating: 4.6, mood: ['quick', 'fresh'], tags: ['Avocado', 'Egg', 'Sourdough'],
    ing: [['Sourdough bread', 2, 'slices'], ['Ripe avocado', 1, 'pcs'], ['Egg', 2, 'pcs'], ['Lemon juice', 1, 'tsp'], ['Chili flakes', 0.25, 'tsp']],
    steps: ['Toast the bread|Toast the sourdough until golden and crisp.|3', 'Smash avocado|Mash avocado with lemon juice and a pinch of salt.|', 'Cook the egg|Fry or poach the eggs to your liking.|4', 'Assemble|Spread avocado on toast, top with egg and chili flakes.|'],
  }),
  mk({
    id: 'tofu-scramble', title: 'Tofu Scramble with Veggies', category: 'Breakfast', emoji: '🍳', photo: 'photo-1482049016688-2d3e1b311543',
    desc: 'A savory plant-based scramble with turmeric, peppers and spinach.',
    time: 15, kcal: 280, protein: 18, fat: 16, carbs: 14, rating: 4.3, mood: ['calm', 'quick'], tags: ['Tofu', 'Vegan'],
    ing: [['Firm tofu', 200, 'g'], ['Bell pepper', 1, 'pcs'], ['Spinach', 1, 'cup'], ['Turmeric', 0.5, 'tsp'], ['Olive oil', 1, 'tbsp']],
    steps: ['Crumble tofu|Press and crumble the tofu into small pieces.|', 'Sauté veggies|Sauté diced pepper in olive oil until soft.|4', 'Scramble|Add tofu, turmeric and salt. Cook, stirring often.|6', 'Add spinach|Fold in spinach until wilted and serve warm.|2'],
  }),
  // ---- Lunch
  mk({
    id: 'avocado-salad', title: 'Avocado Salad', category: 'Lunch', emoji: '🥗', photo: 'photo-1512621776951-a57141f2eefd',
    desc: 'Creamy avocado with crisp greens, cucumber and a lime dressing.',
    time: 15, kcal: 280, protein: 6, fat: 22, carbs: 16, rating: 4.4, mood: ['fresh', 'quick'], tags: ['Avocado', 'Greens'],
    ing: [['Avocado', 1, 'pcs'], ['Mixed greens', 2, 'cup'], ['Cucumber', 1, 'pcs'], ['Lime juice', 1, 'tbsp'], ['Olive oil', 1, 'tbsp']],
    steps: ['Prep greens|Wash and dry the greens, then slice the cucumber.|', 'Slice avocado|Cut the avocado into thick slices.|', 'Dress and serve|Whisk lime juice and oil, toss everything together.|'],
  }),
  mk({
    id: 'quinoa-salad', title: 'Quinoa Salad', category: 'Lunch', emoji: '🥬', photo: 'photo-1546069901-ba9599a7e63c',
    desc: 'Quinoa salad is a healthy mix of cooked quinoa, fresh veggies, and a zesty lemon dressing. Perfect for meal prep and light lunches that keep you full.',
    time: 25, kcal: 320, protein: 11, fat: 12, carbs: 42, rating: 3.8, mood: ['fresh', 'calm'], tags: ['Quinoa', 'Feta'],
    ing: [['Quinoa (cooked)', 1, 'cup'], ['Cucumber (diced)', 1, 'piece'], ['Tomato (chopped)', 1, 'piece'], ['Bell pepper (chopped)', 1, 'piece'], ['Red onion (finely chopped)', 0.25, 'cup'], ['Feta cheese (crumbled)', 0.25, 'cup'], ['Olive oil (extra virgin)', 2, 'tbsp']],
    steps: ['Cook the quinoa|Rinse 1 cup of quinoa under cold water, then cook according to package instructions. Let it cool.|15', 'Prep the veggies|Dice the cucumber, chop the tomato, bell pepper, and red onion.|5', 'Make the dressing|In a small bowl, whisk together olive oil, lemon juice, salt, and pepper.|', 'Mix the salad|In a large bowl, combine the cooked quinoa, veggies, and feta cheese.|', 'Toss with dressing|Pour the dressing over the salad and toss to combine.|', 'Garnish and serve|Add chopped parsley or mint if desired, then serve chilled or at room temperature.|'],
    tip: 'Rinse quinoa well to remove its natural bitter coating.',
  }),
  mk({
    id: 'herb-baked-fish', title: 'Herb-baked Fish', category: 'Lunch', emoji: '🐟', photo: 'photo-1467003909585-2f8a72700288',
    desc: 'Flaky white fish baked with garden herbs, lemon and garlic.',
    time: 25, kcal: 321, protein: 20.2, fat: 8.5, carbs: 32.6, rating: 4.5, difficulty: 'Medium', mood: ['calm'], tags: ['Fish', 'Herbs'],
    ing: [['White fish fillet', 2, 'pcs'], ['Lemon', 1, 'pcs'], ['Garlic', 2, 'cloves'], ['Fresh herbs', 2, 'tbsp'], ['Olive oil', 1, 'tbsp']],
    steps: ['Preheat oven|Heat the oven to 200°C / 390°F.|', 'Season|Rub fillets with oil, garlic, herbs, salt and lemon zest.|', 'Bake|Bake the fish until it flakes easily with a fork.|15', 'Serve|Finish with a squeeze of lemon and fresh herbs.|'],
  }),
  // ---- Snack (smoothie harus kedua)
  mk({
    id: 'rice-cakes', title: 'Rice Cakes with Almond Butter and Banana', category: 'Snack', emoji: '🍌', photo: 'photo-1490474418585-ba9bad8fd0ea',
    desc: 'A crunchy, filling snack with creamy almond butter and sweet banana.',
    time: 3, kcal: 260, protein: 7, fat: 12, carbs: 34, rating: 4.2, mood: ['quick'], tags: ['Banana', 'Almond'],
    ing: [['Rice cakes', 2, 'pcs'], ['Almond butter', 2, 'tbsp'], ['Banana', 1, 'pcs'], ['Cinnamon', 0.25, 'tsp']],
    steps: ['Spread|Spread almond butter on each rice cake.|', 'Top|Add banana slices and a pinch of cinnamon.|'],
  }),
  mk({
    id: 'berry-smoothie', title: 'Seasonal Berry Smoothie', category: 'Snack', emoji: '🥤', photo: 'photo-1553530666-ba11a7da3888',
    desc: 'Frozen berries blended with banana and milk for a cool, fruity boost.',
    time: 5, kcal: 132, protein: 20.2, fat: 8.5, carbs: 32.6, rating: 4.4, mood: ['quick', 'fresh'], tags: ['Berries', 'Smoothie'],
    ing: [['Frozen berries', 1, 'cup'], ['Banana', 1, 'pcs'], ['Milk', 1, 'cup'], ['Honey', 1, 'tsp']],
    steps: ['Add to blender|Put all ingredients in a blender.|', 'Blend|Blend until completely smooth.|1', 'Serve|Pour into a glass and enjoy right away.|'],
  }),
  // ---- Dinner (mozzarella harus kelima)
  mk({
    id: 'ginger-noodle-bowl', title: 'Ginger Noodle Bowl', category: 'Dinner', emoji: '🍜', photo: 'photo-1569718212165-3a8278d5f624',
    desc: 'Warm, comforting, and full of fresh flavor.',
    time: 15, kcal: 410, protein: 14, fat: 11, carbs: 62, rating: 4.7, mood: ['calm', 'spicy', 'quick'], tags: ['Noodles', 'Ginger', 'Bok choy', 'Scallions'],
    ing: [['Noodles', 200, 'g'], ['Fresh ginger', 1, 'tbsp'], ['Bok choy', 2, 'pcs'], ['Scallions', 2, 'pcs'], ['Soy sauce', 2, 'tbsp'], ['Red chili', 1, 'pcs']],
    steps: ['Boil noodles|Cook the noodles according to the package, then drain.|6', 'Sauté aromatics|Sauté ginger and chili in a little oil until fragrant.|2', 'Add greens|Add bok choy and soy sauce, cook until just tender.|3', 'Combine|Toss noodles with the greens and top with scallions.|'],
    tip: 'Add a splash of sesame oil at the end for extra aroma.',
  }),
  mk({
    id: 'moroccan-lentil-stew', title: 'Moroccan Lentil and Rice Stew', category: 'Dinner', emoji: '🍲', photo: 'photo-1547592180-85f173990554',
    desc: 'A hearty, spiced stew of lentils, tomatoes and rice.',
    time: 50, kcal: 375, protein: 21, fat: 8, carbs: 58, rating: 4.6, difficulty: 'Medium', mood: ['calm', 'spicy'], tags: ['Lentil', 'Rice'],
    ing: [['Brown lentils', 1, 'cup'], ['Rice', 1, 'cup'], ['Canned tomatoes', 400, 'g'], ['Onion', 1, 'pcs'], ['Cumin', 1, 'tsp'], ['Paprika', 1, 'tsp']],
    steps: ['Soften onion|Cook diced onion in oil until translucent.|5', 'Add spices|Stir in cumin and paprika for one minute.|1', 'Simmer|Add lentils, tomatoes and water. Simmer until tender.|30', 'Serve|Serve over cooked rice with fresh herbs.|'],
  }),
  mk({
    id: 'chicken-pineapple-pizza', title: 'Chicken & Pineapple Pizza', category: 'Dinner', emoji: '🍕', photo: 'photo-1565299624946-b28f40a0ae38',
    desc: 'Sweet and savory pizza with grilled chicken and juicy pineapple.',
    time: 20, kcal: 483, protein: 28, fat: 16, carbs: 56, rating: 5, mood: ['quick'], tags: ['Chicken', 'Pineapple'],
    ing: [['Pizza dough', 1, 'pcs'], ['Cooked chicken', 1, 'cup'], ['Pineapple chunks', 0.5, 'cup'], ['Mozzarella', 1, 'cup'], ['Tomato sauce', 0.5, 'cup']],
    steps: ['Preheat|Heat the oven to 230°C / 450°F.|', 'Build|Spread sauce on the dough, add cheese, chicken and pineapple.|', 'Bake|Bake until the crust is golden and the cheese bubbles.|12'],
  }),
  mk({
    id: 'paneer-tikka-masala', title: 'Paneer tikka masala', category: 'Dinner', emoji: '🍛', photo: 'photo-1631452180519-c014fe946bc7',
    desc: 'Creamy tomato curry with golden paneer, served with naan.',
    time: 40, kcal: 520, protein: 24, fat: 30, carbs: 38, rating: 4.8, baseServings: 4, difficulty: 'Medium', mood: ['spicy'], tags: ['Curry', 'Paneer'],
    ing: [['Paneer', 400, 'g'], ['Diced tomatoes (28 oz)', 1, 'can'], ['Cumin seeds', 1, 'tsp'], ['Smoked paprika', 1, 'tsp'], ['Curry powder', 2, 'tsp'], ['Cashews', 0.5, 'cup']],
    steps: ['Prep spices|Into a small bowl measure out 1 tsp cumin seeds, 1 tsp smoked paprika, 2 tsp curry powder and 1 cinnamon stick.|', 'Chop cashews|Roughly chop 1/2 cup cashews. Set aside in a small bowl. If you are allergic, you can skip using the cashews.|', 'Fry paneer|Pan-fry paneer cubes until golden on all sides.|6', 'Simmer sauce|Cook spices with tomatoes and cashews, then add the paneer.|20'],
    tip: 'Very finely chopped or ground nuts are a traditional sauce thickener in Indian cuisine.',
  }),
  mk({
    id: 'mozzarella-salad', title: 'Fresh Mozzarella Salad', category: 'Dinner', emoji: '🥗', photo: 'photo-1540189549336-e6e99c3679fe',
    desc: 'Juicy tomatoes, creamy mozzarella and basil with balsamic.',
    time: 10, kcal: 187, protein: 20.2, fat: 8.5, carbs: 32.6, rating: 4.4, mood: ['fresh', 'quick'], tags: ['Mozzarella', 'Basil'],
    ing: [['Mozzarella', 150, 'g'], ['Tomato', 3, 'pcs'], ['Basil', 1, 'cup'], ['Balsamic glaze', 1, 'tbsp'], ['Olive oil', 1, 'tbsp']],
    steps: ['Slice|Slice tomatoes and mozzarella evenly.|', 'Layer|Alternate tomato, cheese and basil on a plate.|', 'Dress|Drizzle with olive oil and balsamic glaze.|'],
  }),
  mk({
    id: 'bbq-jackfruit-sandwich', title: 'BBQ Jackfruit Sandwich', category: 'Dinner', emoji: '🥪', photo: 'photo-1550547660-d9450f859349',
    desc: 'Smoky pulled jackfruit in BBQ sauce, piled on a toasted bun.',
    time: 25, kcal: 420, protein: 9, fat: 8, carbs: 78, rating: 4.1, mood: ['spicy', 'calm'], tags: ['Vegan', 'BBQ'],
    ing: [['Young jackfruit', 1, 'can'], ['BBQ sauce', 0.5, 'cup'], ['Burger buns', 2, 'pcs'], ['Red cabbage slaw', 1, 'cup']],
    steps: ['Shred|Drain and shred the jackfruit with two forks.|', 'Simmer|Cook the jackfruit with BBQ sauce until sticky.|12', 'Assemble|Toast buns, fill with jackfruit and slaw.|'],
  }),
  // ================= SALAD sehat (ditandai hydrating)
  mk({
    id: 'rainbow-chickpea-salad', title: 'Rainbow Chickpea Salad', category: 'Salad', emoji: '🥗', photo: 'photo-1540420773420-3366772f4999', hydrating: true,
    desc: 'Crunchy veggies and protein-rich chickpeas tossed in a lemon-olive oil dressing. Filling, colorful and ready in minutes.',
    time: 15, kcal: 340, protein: 14, fat: 12, carbs: 44, rating: 4.6, mood: ['fresh', 'quick'], tags: ['Chickpea', 'Veggies', 'Hydrating'],
    ing: [['Canned chickpeas', 1, 'cup'], ['Cucumber', 1, 'pcs'], ['Cherry tomatoes', 1, 'cup'], ['Red cabbage', 1, 'cup'], ['Carrot', 1, 'pcs'], ['Lemon juice', 2, 'tbsp'], ['Olive oil', 1, 'tbsp']],
    steps: ['Drain & rinse|Drain the chickpeas and rinse them under cold water.|', 'Chop the veggies|Dice the cucumber, halve the tomatoes, shred the cabbage and carrot.|5', 'Whisk dressing|Whisk lemon juice, olive oil, salt and pepper.|', 'Toss|Combine everything in a large bowl and toss well. Serve chilled.|'],
    tip: 'Make it a day ahead: the flavors get better after a few hours in the fridge.',
  }),
  mk({
    id: 'watermelon-feta-salad', title: 'Watermelon, Feta & Mint Salad', category: 'Salad', emoji: '🍉', photo: 'photo-1563114773-84221bd62daa', hydrating: true,
    desc: 'Juicy watermelon, salty feta and fresh mint. A cooling salad that is mostly water and full of flavor.',
    time: 10, kcal: 210, protein: 6, fat: 9, carbs: 28, rating: 4.7, mood: ['fresh', 'quick'], tags: ['Watermelon', 'Feta', 'Hydrating'],
    ing: [['Watermelon', 3, 'cup'], ['Feta cheese', 0.5, 'cup'], ['Fresh mint', 0.25, 'cup'], ['Lime juice', 1, 'tbsp'], ['Olive oil', 1, 'tsp']],
    steps: ['Cube the melon|Cut the watermelon into bite-size cubes and remove seeds.|', 'Add toppings|Crumble feta over the watermelon and scatter torn mint leaves.|', 'Dress|Drizzle with lime juice and olive oil. Serve immediately.|'],
  }),
  mk({
    id: 'cucumber-tomato-salad', title: 'Cucumber Tomato Salad with Lemon Yogurt', category: 'Salad', emoji: '🥒', photo: 'photo-1604909052743-94e838986d24', hydrating: true,
    desc: 'Crisp cucumber and ripe tomato in a creamy lemon yogurt dressing. Light, refreshing and super hydrating.',
    time: 10, kcal: 130, protein: 6, fat: 5, carbs: 16, rating: 4.4, mood: ['fresh', 'quick', 'calm'], tags: ['Cucumber', 'Tomato', 'Hydrating'],
    ing: [['Cucumber', 2, 'pcs'], ['Tomato', 2, 'pcs'], ['Red onion', 0.25, 'pcs'], ['Plain yogurt', 0.5, 'cup'], ['Lemon juice', 1, 'tbsp'], ['Fresh mint', 2, 'tbsp']],
    steps: ['Slice|Slice cucumber and tomato, and thinly slice the red onion.|', 'Mix dressing|Stir yogurt with lemon juice, salt and chopped mint.|', 'Combine|Fold the vegetables into the dressing and serve cold.|'],
  }),
  mk({
    id: 'mediterranean-tuna-salad', title: 'Mediterranean Tuna Salad', category: 'Salad', emoji: '🐟', photo: 'photo-1546793665-c74683f339c1',
    desc: 'High-protein tuna with olives, greens and cherry tomatoes. A quick, balanced lunch.',
    time: 15, kcal: 330, protein: 28, fat: 16, carbs: 18, rating: 4.3, mood: ['quick', 'fresh'], tags: ['Tuna', 'Protein'],
    ing: [['Canned tuna', 1, 'can'], ['Mixed greens', 2, 'cup'], ['Cherry tomatoes', 0.5, 'cup'], ['Black olives', 0.25, 'cup'], ['Cucumber', 1, 'pcs'], ['Olive oil', 1, 'tbsp'], ['Lemon juice', 1, 'tbsp']],
    steps: ['Drain tuna|Drain the tuna and flake it with a fork.|', 'Build the base|Arrange greens, tomatoes, cucumber and olives in a bowl.|', 'Top & dress|Add the tuna and drizzle with olive oil and lemon juice.|'],
  }),
  mk({
    id: 'tropical-fruit-salad', title: 'Tropical Fruit Salad with Lime & Mint', category: 'Salad', emoji: '🍍', photo: 'photo-1490474418585-ba9bad8fd0ea', hydrating: true,
    desc: 'Pineapple, papaya, mango and strawberries with lime and mint. Naturally sweet and water-rich.',
    time: 10, kcal: 160, protein: 2, fat: 1, carbs: 40, rating: 4.5, mood: ['fresh', 'quick'], tags: ['Fruit', 'Tropical', 'Hydrating'],
    ing: [['Pineapple chunks', 1, 'cup'], ['Papaya', 1, 'cup'], ['Mango', 1, 'pcs'], ['Strawberries', 0.5, 'cup'], ['Lime juice', 1, 'tbsp'], ['Fresh mint', 1, 'tbsp']],
    steps: ['Cut the fruit|Cube the pineapple, papaya and mango; slice the strawberries.|', 'Mix|Toss everything with lime juice and chopped mint.|', 'Chill|Chill for 15 minutes before serving.|15'],
  }),
  mk({
    id: 'healthy-gado-gado', title: 'Healthy Gado-gado', category: 'Salad', emoji: '🥜', photo: 'photo-1512621776951-a57141f2eefd', hydrating: true,
    desc: 'Indonesian vegetable salad with tofu, egg and a lighter peanut dressing.',
    time: 25, kcal: 390, protein: 20, fat: 20, carbs: 34, rating: 4.6, difficulty: 'Medium', mood: ['calm', 'fresh'], tags: ['Indonesian', 'Tofu', 'Hydrating'],
    ing: [['Cabbage', 1, 'cup'], ['Green beans', 1, 'cup'], ['Bean sprouts', 1, 'cup'], ['Cucumber', 1, 'pcs'], ['Firm tofu', 150, 'g'], ['Egg', 2, 'pcs'], ['Peanut butter', 2, 'tbsp'], ['Lime juice', 1, 'tbsp']],
    steps: ['Blanch veggies|Briefly blanch cabbage, green beans and sprouts, then drain.|4', 'Cook protein|Boil the eggs and pan-fry the tofu until golden.|10', 'Make dressing|Whisk peanut butter with lime juice, a little warm water and chili.|', 'Assemble|Arrange vegetables, tofu and eggs on a plate and pour the dressing over.|'],
    tip: 'Thin the peanut dressing with warm water to cut calories without losing flavor.',
  }),
  // ================= MINUMAN bergizi
  mk({
    id: 'cucumber-mint-water', title: 'Cucumber Mint Infused Water', category: 'Drinks', emoji: '💧', photo: 'photo-1556679343-c7306c1976bc', hydrating: true,
    desc: 'Plain water made more inviting with cucumber, mint and lemon. Zero sugar.',
    time: 5, kcal: 8, protein: 0, fat: 0, carbs: 2, rating: 4.3, baseServings: 4, mood: ['fresh', 'quick', 'calm'], tags: ['Infused water', 'Hydrating'],
    ing: [['Cucumber', 1, 'pcs'], ['Fresh mint', 0.25, 'cup'], ['Lemon', 1, 'pcs'], ['Cold water', 1, 'l']],
    steps: ['Slice|Thinly slice the cucumber and lemon.|', 'Infuse|Add slices and mint to a jug of cold water.|', 'Rest|Refrigerate for at least 30 minutes, then serve over ice.|30'],
  }),
  mk({
    id: 'watermelon-lime-cooler', title: 'Watermelon Lime Cooler', category: 'Drinks', emoji: '🍉', photo: 'photo-1546173159-315724a31696', hydrating: true,
    desc: 'Blended watermelon with lime and mint. Naturally sweet, no added sugar needed.',
    time: 5, kcal: 90, protein: 2, fat: 0, carbs: 22, rating: 4.6, baseServings: 2, mood: ['fresh', 'quick'], tags: ['Watermelon', 'Hydrating'],
    ing: [['Watermelon', 3, 'cup'], ['Lime juice', 2, 'tbsp'], ['Fresh mint', 6, 'leaves'], ['Ice cubes', 1, 'cup']],
    steps: ['Blend|Blend watermelon, lime juice and mint until smooth.|1', 'Serve|Pour over ice and garnish with extra mint.|'],
  }),
  mk({
    id: 'green-power-smoothie', title: 'Green Power Smoothie', category: 'Drinks', emoji: '🥬', photo: 'photo-1622597467836-f3285f2131b8',
    desc: 'Spinach, banana and yogurt for a fiber-rich, energizing smoothie.',
    time: 5, kcal: 180, protein: 7, fat: 3, carbs: 34, rating: 4.4, baseServings: 1, mood: ['quick', 'fresh'], tags: ['Spinach', 'Smoothie'],
    ing: [['Spinach', 1, 'cup'], ['Banana', 1, 'pcs'], ['Plain yogurt', 0.5, 'cup'], ['Milk', 0.5, 'cup'], ['Chia seeds', 1, 'tsp']],
    steps: ['Blend|Blend everything until completely smooth.|1', 'Serve|Pour into a glass and drink right away.|'],
  }),
  mk({
    id: 'ginger-lemon-honey-tea', title: 'Ginger Lemon Honey Tea', category: 'Drinks', emoji: '🍵', photo: 'photo-1571934811356-5cc061b6821f', hydrating: true,
    desc: 'A warming, soothing tea with fresh ginger, lemon and a little honey.',
    time: 10, kcal: 45, protein: 0, fat: 0, carbs: 12, rating: 4.5, baseServings: 2, mood: ['calm', 'spicy'], tags: ['Ginger', 'Tea', 'Hydrating'],
    ing: [['Fresh ginger', 2, 'tbsp'], ['Water', 2, 'cup'], ['Lemon juice', 1, 'tbsp'], ['Honey', 2, 'tsp']],
    steps: ['Simmer ginger|Simmer sliced ginger in water.|8', 'Add lemon & honey|Strain into cups and stir in lemon juice and honey.|'],
  }),
  mk({
    id: 'mango-yogurt-lassi', title: 'Mango Yogurt Lassi', category: 'Drinks', emoji: '🥭', photo: 'photo-1553530666-ba11a7da3888',
    desc: 'Creamy mango and yogurt drink with a touch of cardamom.',
    time: 5, kcal: 210, protein: 8, fat: 4, carbs: 38, rating: 4.7, baseServings: 1, mood: ['quick', 'calm'], tags: ['Mango', 'Yogurt'],
    ing: [['Ripe mango', 1, 'cup'], ['Plain yogurt', 0.75, 'cup'], ['Milk', 0.25, 'cup'], ['Cardamom', 0.25, 'tsp']],
    steps: ['Blend|Blend mango, yogurt, milk and cardamom until silky.|1', 'Serve|Serve chilled in a tall glass.|'],
  }),
  mk({
    id: 'coconut-pineapple-cooler', title: 'Coconut Water Pineapple Cooler', category: 'Drinks', emoji: '🥥', photo: 'photo-1544145945-f90425340c7e', hydrating: true,
    desc: 'Coconut water blended with pineapple and lime. A light, refreshing post-workout drink.',
    time: 5, kcal: 120, protein: 1, fat: 0, carbs: 29, rating: 4.4, baseServings: 2, mood: ['fresh', 'quick'], tags: ['Coconut water', 'Hydrating'],
    ing: [['Coconut water', 2, 'cup'], ['Pineapple chunks', 1, 'cup'], ['Lime juice', 1, 'tbsp'], ['Ice cubes', 1, 'cup']],
    steps: ['Blend|Blend pineapple, coconut water and lime juice until smooth.|1', 'Serve|Pour over ice and enjoy.|'],
  }),
  // ================= NUSANTARA & DUNIA (ditambahkan belakangan agar urutan meal plan lama tidak berubah)
  ...nusantara,
  ...dunia, ...mancanegara,
];

export const byId = (id) => recipes.find((r) => r.id === id);

export const buildPlan = (shift = 1) =>
  Array.from({ length: 7 }, (_, d) =>
    Object.fromEntries(
      SLOTS.map((slot, i) => {
        const pool = recipes.filter((r) => r.category === slot);
        return [slot, pool[(d + shift + i) % pool.length].id];
      })
    )
  );

export const initialShopping = [
  { id: 's1', name: 'Greek yogurt', qty: '2 cups', done: false },
  { id: 's2', name: 'Mixed berries', qty: '1 cup', done: false },
  { id: 's3', name: 'Avocado', qty: '3 pcs', done: true },
  { id: 's4', name: 'Olive oil', qty: '1 bottle', done: false },
];

export const initialPantry = [
  { id: 'p1', name: 'Tomato', emoji: '🍅', qty: '4 pcs' },
  { id: 'p2', name: 'Lemon', emoji: '🍋', qty: '2 pcs' },
  { id: 'p3', name: 'Cheese', emoji: '🧀', qty: '1 block' },
  { id: 'p4', name: 'Pasta', emoji: '🍝', qty: '500 g' },
];

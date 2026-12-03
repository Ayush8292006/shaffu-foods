import IMAGES from '../config/images';

// All real Curriies4U products, combos, and value packs from https://www.shaffufoods.in/curriies4u/
// Spice levels are marked as editable placeholders (1 = Mild, 2 = Medium, 3 = Rich Spice).

export const PACK_CATEGORIES = [
  { id: 'all', label: 'All Packs' },
  { id: 'singles', label: 'Singles' },
  { id: 'combos', label: 'Combos' },
  { id: 'value-packs', label: 'Value Packs' },
];

export const PRODUCTS = [
  // === SINGLES (all 300 g pouches, 100% vegetarian, Ready in 3 minutes) ===
  {
    id: 'dal-makhani',
    slug: 'dal-makhani',
    name: 'Dal Makhani',
    category: 'singles',
    packSize: '300 g',
    serves: 'Serves 2',
    mrp: 199,
    veg: true,
    readyTime: 'Ready in 3 minutes',
    spiceLevel: 1, // Editable placeholder
    spiceNote: 'Editable spice placeholder',
    shortDescription: 'Whole black lentils with butter and fresh cream in a tomato-based gravy.',
    description:
      'Slow-simmered whole black lentils finished with butter and fresh cream in a rich tomato-based gravy. 100% vegetarian, no palm oil, no added preservatives, no added MSG, and no artificial colours or flavours.',
    servingIdea: {
      pairing: 'Butter Naan or Steamed Jeera Rice',
      tip: 'Warm through following the pouch instructions, swirl in a touch of fresh coriander, and serve alongside hot rotis, naan, or jeera rice.',
      bestWith: ['Naan', 'Jeera Rice', 'Roti'],
    },
    image: IMAGES.packs['dal-makhani'],
    bowlImage: IMAGES.categories['dal-makhani'],
    buyNowUrl: 'https://www.shaffufoods.in/curriies4u/',
    bigBasketUrl: 'https://www.bigbasket.com/pb/curriies4u/',
    featured: true,
  },
  {
    id: 'punjabi-rajma',
    slug: 'punjabi-rajma',
    name: 'Punjabi Rajma',
    category: 'singles',
    packSize: '300 g',
    serves: null,
    mrp: 179,
    veg: true,
    readyTime: 'Ready in 3 minutes',
    spiceLevel: 2, // Editable placeholder
    spiceNote: 'Editable spice placeholder',
    shortDescription: 'Red kidney beans in a mildly spiced tomato-onion gravy.',
    description:
      'Tender red kidney beans cooked in a mildly spiced tomato-onion gravy for classic North Indian comfort. 100% vegetarian, no palm oil, no added preservatives, no added MSG, and no artificial colours or flavours.',
    servingIdea: {
      pairing: 'Steamed Basmati Rice & Sliced Onions',
      tip: 'Spoon steaming Punjabi Rajma over fluffy basmati rice with a squeeze of lemon and crisp onion rings for timeless Rajma Chawal.',
      bestWith: ['Steamed Rice', 'Roti', 'Jeera Rice'],
    },
    image: IMAGES.packs['punjabi-rajma'],
    bowlImage: IMAGES.categories['punjabi-rajma'],
    buyNowUrl: 'https://www.shaffufoods.in/curriies4u/',
    bigBasketUrl: 'https://www.bigbasket.com/pb/curriies4u/',
    featured: true,
  },
  {
    id: 'hyderabadi-veg-biryani',
    slug: 'hyderabadi-veg-biryani',
    name: 'Hyderabadi Veg Biryani',
    category: 'singles',
    packSize: '300 g',
    serves: null,
    mrp: 159,
    veg: true,
    readyTime: 'Ready in 3 minutes',
    spiceLevel: 2, // Editable placeholder
    spiceNote: 'Editable spice placeholder',
    shortDescription: 'Basmati rice, vegetables and aromatic spices.',
    description:
      'Fragrant basmati rice layered with vegetables and aromatic spices for a complete one-pouch meal. 100% vegetarian, no palm oil, no added preservatives, no added MSG, and no artificial colours or flavours.',
    servingIdea: {
      pairing: 'Chilled Cucumber Raita & Papad',
      tip: 'Fluff gently with a fork right after heating and pair with cool mint raita and roasted papad.',
      bestWith: ['Raita', 'Salad', 'Papad'],
    },
    image: IMAGES.packs['hyderabadi-veg-biryani'],
    bowlImage: IMAGES.categories['hyderabadi-veg-biryani'],
    buyNowUrl: 'https://www.shaffufoods.in/curriies4u/',
    bigBasketUrl: 'https://www.bigbasket.com/pb/curriies4u/',
    featured: true,
  },
  {
    id: 'dal-tadka',
    slug: 'dal-tadka',
    name: 'Dal Tadka',
    category: 'singles',
    packSize: '300 g',
    serves: 'Serves 2',
    mrp: 159,
    veg: true,
    readyTime: 'Ready in 3 minutes',
    spiceLevel: 2, // Editable placeholder
    spiceNote: 'Editable spice placeholder',
    shortDescription: 'Yellow lentils with tomatoes, onions, ginger and garlic.',
    description:
      'Homestyle yellow lentils simmered with tomatoes, onions, ginger and garlic for everyday ghar ka swad. 100% vegetarian, no palm oil, no added preservatives, no added MSG, and no artificial colours or flavours.',
    servingIdea: {
      pairing: 'Steamed Rice or Phulka Rotis',
      tip: 'Serve piping hot with steamed rice or soft phulkas and a side of pickle for an effortless everyday meal.',
      bestWith: ['Steamed Rice', 'Roti', 'Paratha'],
    },
    image: IMAGES.packs['dal-tadka'],
    bowlImage: IMAGES.categories['dal-tadka'],
    buyNowUrl: 'https://www.shaffufoods.in/curriies4u/',
    bigBasketUrl: 'https://www.bigbasket.com/pb/curriies4u/',
    featured: true,
  },
  {
    id: 'mutter-paneer',
    slug: 'mutter-paneer',
    name: 'Mutter Paneer',
    category: 'singles',
    packSize: '300 g',
    serves: null,
    mrp: 260,
    veg: true,
    readyTime: 'Ready in 3 minutes',
    spiceLevel: 2, // Editable placeholder
    spiceNote: 'Editable spice placeholder',
    shortDescription: 'Soft cottage cheese and green peas in an onion-tomato gravy.',
    description:
      'Soft cottage cheese cubes and tender green peas simmered in a rich onion-tomato gravy. 100% vegetarian, no palm oil, no added preservatives, no added MSG, and no artificial colours or flavours.',
    servingIdea: {
      pairing: 'Tandoori Roti, Naan or Pulao',
      tip: 'Enjoy hot with flaky parathas, warm naan, or jeera pulao for a restaurant-style dinner at home.',
      bestWith: ['Naan', 'Paratha', 'Pulao'],
    },
    image: IMAGES.packs['mutter-paneer'],
    bowlImage: IMAGES.categories['mutter-paneer'],
    buyNowUrl: 'https://www.shaffufoods.in/curriies4u/',
    bigBasketUrl: 'https://www.bigbasket.com/pb/curriies4u/',
    featured: true,
  },
  {
    id: 'punjabi-chole',
    slug: 'punjabi-chole',
    name: 'Punjabi Chole',
    category: 'singles',
    packSize: '300 g',
    serves: null,
    mrp: 189,
    veg: true,
    readyTime: 'Ready in 3 minutes',
    spiceLevel: 3, // Editable placeholder
    spiceNote: 'Editable spice placeholder',
    shortDescription: 'Whole chickpeas in a flavourful tomato gravy.',
    description:
      'Hearty whole chickpeas simmered in a flavourful tomato gravy crafted for bold North Indian warmth. 100% vegetarian, no palm oil, no added preservatives, no added MSG, and no artificial colours or flavours.',
    servingIdea: {
      pairing: 'Kulcha, Puri or Jeera Rice',
      tip: 'Top with thin onion rings and a dash of lime, and serve alongside warm kulchas, rotis, or steamed rice.',
      bestWith: ['Kulcha', 'Rice', 'Roti'],
    },
    image: IMAGES.packs['punjabi-chole'],
    bowlImage: IMAGES.categories['punjabi-chole'],
    buyNowUrl: 'https://www.shaffufoods.in/curriies4u/',
    bigBasketUrl: 'https://www.bigbasket.com/pb/curriies4u/',
    featured: true,
  },

  // === COMBOS ===
  {
    id: 'combo-of-4',
    slug: 'combo-of-4',
    name: 'Combo of 4',
    category: 'combos',
    packSize: '4 × 300 g',
    serves: '4 Pouches',
    mrp: 999,
    veg: true,
    readyTime: 'Ready in 3 minutes each',
    spiceLevel: 2,
    spiceNote: 'Assorted',
    shortDescription:
      'Dal Makhani, Hyderabadi Veg Biryani, Punjabi Chole and Mutter Paneer — 300 g each.',
    description:
      'A curated box of four customer favourites: Dal Makhani, Hyderabadi Veg Biryani, Punjabi Chole, and Mutter Paneer (300 g each). 100% vegetarian with no palm oil, no added preservatives, no added MSG, and no artificial colours or flavours.',
    includes: ['Dal Makhani (300 g)', 'Hyderabadi Veg Biryani (300 g)', 'Punjabi Chole (300 g)', 'Mutter Paneer (300 g)'],
    servingIdea: {
      pairing: 'Family Dinner or Workweek Stash',
      tip: 'Keep all four on hand for effortless weekday dinners, hostel nights, or weekend hosting.',
      bestWith: ['Roti', 'Rice', 'Naan'],
    },
    image: IMAGES.combos['combo-of-4'],
    bowlImage: IMAGES.categories['mutter-paneer'],
    buyNowUrl: 'https://www.shaffufoods.in/curriies4u/',
    bigBasketUrl: 'https://www.bigbasket.com/pb/curriies4u/',
    featured: false,
  },
  {
    id: 'combo-of-3',
    slug: 'combo-of-3',
    name: 'Combo of 3',
    category: 'combos',
    packSize: '3 × 300 g',
    serves: '3 Pouches',
    mrp: 544,
    veg: true,
    readyTime: 'Ready in 3 minutes each',
    spiceLevel: 2,
    spiceNote: 'Assorted',
    shortDescription: 'Dal Makhani, Punjabi Chole and Punjabi Rajma — 300 g each.',
    description:
      'Three hearty Punjabi classics in one convenient pack: Dal Makhani, Punjabi Chole, and Punjabi Rajma (300 g each). 100% vegetarian, no palm oil, no added preservatives, no added MSG.',
    includes: ['Dal Makhani (300 g)', 'Punjabi Chole (300 g)', 'Punjabi Rajma (300 g)'],
    servingIdea: {
      pairing: 'Steamed Rice & Fresh Rotis',
      tip: 'Ideal for Punjabi curry lovers — rotate between Rajma Chawal, Chole Roti, and Dal Makhani nights.',
      bestWith: ['Steamed Rice', 'Roti', 'Naan'],
    },
    image: IMAGES.combos['combo-of-3'],
    bowlImage: IMAGES.categories['punjabi-rajma'],
    buyNowUrl: 'https://www.shaffufoods.in/curriies4u/',
    bigBasketUrl: 'https://www.bigbasket.com/pb/curriies4u/',
    featured: false,
  },
  {
    id: 'combo-2-biryani-1-dal',
    slug: 'combo-2-biryani-1-dal',
    name: '2 Hyderabadi Biryani + 1 Dal Makhani',
    category: 'combos',
    packSize: '3 × 300 g',
    serves: '3 Pouches',
    mrp: 517,
    veg: true,
    readyTime: 'Ready in 3 minutes each',
    spiceLevel: 2,
    spiceNote: 'Assorted',
    shortDescription: 'Two pouches of Hyderabadi Veg Biryani paired with one rich Dal Makhani.',
    description:
      'Double up on fragrant Hyderabadi Veg Biryani and pair it with creamy Dal Makhani (300 g each). 100% vegetarian, no palm oil, no added preservatives, no added MSG.',
    includes: ['2 × Hyderabadi Veg Biryani (300 g)', '1 × Dal Makhani (300 g)'],
    servingIdea: {
      pairing: 'Raita, Salad & Warm Rotis',
      tip: 'Great for travel days and quick office lunches where biryani is the star.',
      bestWith: ['Raita', 'Naan', 'Salad'],
    },
    image: IMAGES.combos['combo-2-biryani-1-dal'],
    bowlImage: IMAGES.categories['hyderabadi-veg-biryani'],
    buyNowUrl: 'https://www.shaffufoods.in/curriies4u/',
    bigBasketUrl: 'https://www.bigbasket.com/pb/curriies4u/',
    featured: false,
  },

  // === VALUE PACKS ===
  {
    id: 'combo-of-6',
    slug: 'combo-of-6',
    name: 'Combo of 6 (Complete Variety)',
    category: 'value-packs',
    packSize: '6 × 300 g',
    serves: '6 Pouches',
    mrp: 1140,
    veg: true,
    readyTime: 'Ready in 3 minutes each',
    spiceLevel: 2,
    spiceNote: 'Full Range',
    shortDescription: 'One pouch each of all six Curriies4U signature meals.',
    description:
      'Experience the entire Curriies4U menu in one value pack: Dal Makhani, Punjabi Rajma, Hyderabadi Veg Biryani, Dal Tadka, Mutter Paneer, and Punjabi Chole (300 g each). 100% vegetarian, no palm oil, no added preservatives, no added MSG.',
    includes: [
      'Dal Makhani (300 g)',
      'Punjabi Rajma (300 g)',
      'Hyderabadi Veg Biryani (300 g)',
      'Dal Tadka (300 g)',
      'Mutter Paneer (300 g)',
      'Punjabi Chole (300 g)',
    ],
    servingIdea: {
      pairing: 'Full Week of Homestyle Meals',
      tip: 'Perfect starter pack for families, students, or long trips so every meal feels fresh and different.',
      bestWith: ['Rice', 'Roti', 'Naan', 'Raita'],
    },
    image: IMAGES.combos['combo-of-6'],
    bowlImage: IMAGES.categories['dal-makhani'],
    buyNowUrl: 'https://www.shaffufoods.in/curriies4u/',
    bigBasketUrl: 'https://www.bigbasket.com/pb/curriies4u/',
    featured: false,
  },
  {
    id: 'dal-makhani-pack-of-6',
    slug: 'dal-makhani-pack-of-6',
    name: 'Dal Makhani Pack of 6',
    category: 'value-packs',
    packSize: '6 × 300 g',
    serves: '6 Pouches (Serves 2 each)',
    mrp: 1194,
    veg: true,
    readyTime: 'Ready in 3 minutes each',
    spiceLevel: 1,
    spiceNote: 'Editable spice placeholder',
    shortDescription: 'Six 300 g pouches of our signature creamy Dal Makhani for true fans.',
    description:
      'Stock up on six 300 g pouches of Curriies4U Dal Makhani — whole black lentils with butter and fresh cream in a tomato-based gravy. 100% vegetarian, no palm oil, no added preservatives, no added MSG.',
    includes: ['6 × Dal Makhani (300 g each, Serves 2 per pouch)'],
    servingIdea: {
      pairing: 'Naan, Paratha or Jeera Rice',
      tip: 'Always have a comforting bowl of Dal Makhani ready for guests, family dinners, or busy workdays.',
      bestWith: ['Naan', 'Jeera Rice', 'Roti'],
    },
    image: IMAGES.combos['dal-makhani-pack-of-6'],
    bowlImage: IMAGES.categories['dal-makhani'],
    buyNowUrl: 'https://www.shaffufoods.in/curriies4u/',
    bigBasketUrl: 'https://www.bigbasket.com/pb/curriies4u/',
    featured: false,
  },
];

export const SINGLE_PRODUCTS = PRODUCTS.filter((p) => p.category === 'singles');
export const COMBO_PRODUCTS = PRODUCTS.filter((p) => p.category === 'combos');
export const VALUE_PACK_PRODUCTS = PRODUCTS.filter((p) => p.category === 'value-packs');

export function getProductBySlug(slug) {
  return PRODUCTS.find((p) => p.slug === slug) || null;
}

export function formatINR(amount) {
  return `₹${Number(amount).toLocaleString('en-IN')}`;
}

export default PRODUCTS;

import { REAL_IMAGES } from './realImages';

// Verified Unsplash Indian food & lifestyle fallbacks so zero images ever break
export const FALLBACK_IMAGES = {
  heroBg:
    'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1400&q=80',
  dalMakhani:
    'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=900&q=80',
  punjabiRajma:
    'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=900&q=80',
  biryani:
    'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=900&q=80',
  dalTadka:
    'https://images.unsplash.com/photo-1626500155537-93690c24099e?auto=format&fit=crop&w=900&q=80',
  mutterPaneer:
    'https://images.unsplash.com/photo-1631452180539-96aca7d48617?auto=format&fit=crop&w=900&q=80',
  punjabiChole:
    'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=80',
  naanRoti:
    'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=80',
  riceBowl:
    'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=900&q=80',
  busyWeeknights:
    'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=800&q=80',
  hostelStudents:
    'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80',
  travelTrekking:
    'https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&w=800&q=80',
  officeLunch:
    'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
  lateNight:
    'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80',
  kitchenStory:
    'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1000&q=80',
  familyTable:
    'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1000&q=80',
  spicesTable:
    'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1000&q=80',
};

export const IMAGES = {
  logo: {
    src: REAL_IMAGES.logo,
    fallback: null, // Falls back to serif wordmark + steam SVG
  },
  heroBanner: {
    src: REAL_IMAGES.hero1,
    fallback: FALLBACK_IMAGES.heroBg,
  },
  heroFestive: {
    src: REAL_IMAGES.hero2,
    fallback: FALLBACK_IMAGES.familyTable,
  },
  heatingMethods: {
    src: REAL_IMAGES.feature2,
    fallback: FALLBACK_IMAGES.kitchenStory,
  },
  brandHighlights: {
    src: REAL_IMAGES.feature1,
    fallback: FALLBACK_IMAGES.spicesTable,
  },
  categories: {
    'dal-makhani': { src: REAL_IMAGES.categories['dal-makhani'], fallback: FALLBACK_IMAGES.dalMakhani },
    'punjabi-rajma': { src: REAL_IMAGES.categories['punjabi-rajma'], fallback: FALLBACK_IMAGES.punjabiRajma },
    'hyderabadi-veg-biryani': { src: REAL_IMAGES.categories['hyderabadi-veg-biryani'], fallback: FALLBACK_IMAGES.biryani },
    'dal-tadka': { src: REAL_IMAGES.categories['dal-tadka'], fallback: FALLBACK_IMAGES.dalTadka },
    'mutter-paneer': { src: REAL_IMAGES.categories['mutter-paneer'], fallback: FALLBACK_IMAGES.mutterPaneer },
    'punjabi-chole': { src: REAL_IMAGES.categories['punjabi-chole'], fallback: FALLBACK_IMAGES.punjabiChole },
  },
  packs: {
    'dal-makhani': { src: REAL_IMAGES.packs['dal-makhani'], fallback: FALLBACK_IMAGES.dalMakhani, transparent: false },
    'punjabi-rajma': { src: REAL_IMAGES.packs['punjabi-rajma'], fallback: FALLBACK_IMAGES.punjabiRajma, transparent: false },
    'hyderabadi-veg-biryani': { src: REAL_IMAGES.packs['hyderabadi-veg-biryani'], fallback: FALLBACK_IMAGES.biryani, transparent: true },
    'dal-tadka': { src: REAL_IMAGES.packs['dal-tadka'], fallback: FALLBACK_IMAGES.dalTadka, transparent: false },
    'mutter-paneer': { src: REAL_IMAGES.packs['mutter-paneer'], fallback: FALLBACK_IMAGES.mutterPaneer, transparent: true },
    'punjabi-chole': { src: REAL_IMAGES.packs['punjabi-chole'], fallback: FALLBACK_IMAGES.punjabiChole, transparent: true },
  },
  combos: {
    'combo-of-4': { src: REAL_IMAGES.combos['combo-of-4'], fallback: FALLBACK_IMAGES.familyTable, transparent: true },
    'combo-of-3': { src: REAL_IMAGES.combos['combo-of-3'], fallback: FALLBACK_IMAGES.dalMakhani, transparent: true },
    'combo-2-biryani-1-dal': { src: REAL_IMAGES.combos['combo-2-biryani-1-dal'], fallback: FALLBACK_IMAGES.biryani, transparent: true },
    'combo-of-6': { src: REAL_IMAGES.combos['combo-of-6'], fallback: FALLBACK_IMAGES.familyTable, transparent: true },
    'dal-makhani-pack-of-6': { src: REAL_IMAGES.combos['dal-makhani-pack-of-6'], fallback: FALLBACK_IMAGES.dalMakhani, transparent: false },
  },
  occasions: {
    weeknights: { src: '/images/real/lifestyle-1.jpg', fallback: FALLBACK_IMAGES.busyWeeknights },
    hostel: { src: '/images/real/lifestyle-2.jpg', fallback: FALLBACK_IMAGES.hostelStudents },
    travel: { src: '/images/real/travel.jpg', fallback: FALLBACK_IMAGES.travelTrekking },
    office: { src: '/images/real/office.jpg', fallback: FALLBACK_IMAGES.officeLunch },
    lateNight: { src: '/images/real/late-night.jpg', fallback: FALLBACK_IMAGES.lateNight },
  },
  about: {
    facility1: { src: '/images/real/factory-1.jpg', fallback: FALLBACK_IMAGES.kitchenStory },
    facility2: { src: '/images/real/factory-2.jpg', fallback: FALLBACK_IMAGES.spicesTable },
    team: { src: '/images/real/team.jpg', fallback: FALLBACK_IMAGES.familyTable },
  },
  pairings: {
    rice: { src: '/images/real/pairing-rice.jpg', fallback: FALLBACK_IMAGES.riceBowl },
    roti: { src: '/images/real/pairing-roti.jpg', fallback: FALLBACK_IMAGES.naanRoti },
    naan: { src: '/images/real/pairing-naan.jpg', fallback: FALLBACK_IMAGES.naanRoti },
  },
};

export default IMAGES;

// Editable site-wide configuration for Curriies4U by Shaffu Foods.
// All real data from https://www.shaffufoods.in/curriies4u/ is wired in below.

export const SITE_CONFIG = {
  brandName: 'Curriies4U',
  tagline: 'Nutritious and Delicious',
  heroSubtitleTagline: 'Ghar Ka Swad Without The Wait',
  parentBrand: 'Shaffu Foods',
  sisterBrand: {
    name: 'Tadka By Shaffu',
    description: 'Our fresh-meal sister brand crafted by Shaffu Foods.',
    url: 'https://www.shaffufoods.in/',
  },
  directShopUrl: 'https://www.shaffufoods.in/curriies4u/',

  announcementBar:
    '100% Vegetarian • No Palm Oil & No Added Preservatives • Ready in about 3 minutes • Shop direct on shaffufoods.in',

  contact: {
    company: 'Shaffu Foods',
    phone: '+91 8851 430 161',
    phoneHref: 'tel:+918851430161',
    whatsappNumber: '919773789978',
    whatsappDisplay: '+91 97737 89978',
    whatsappMessage: "Hi Curriies4U, I'd like to order",
    get whatsappUrl() {
      return `https://wa.me/${this.whatsappNumber}?text=${encodeURIComponent(this.whatsappMessage)}`;
    },
    instagramHandle: '@curriies4u',
    instagramUrl: 'https://www.instagram.com/curriies4u/',
    emailPlaceholder: 'hello@shaffufoods.in (editable)',
    addressPlaceholder: 'Shaffu Foods Kitchen & Office — Address Placeholder (editable in siteConfig.js)',
  },

  // Real allowed claims only
  claims: {
    notInside: [
      { id: 'palm-oil', label: 'Palm Oil', note: 'Zero palm oil used' },
      { id: 'preservatives', label: 'Added Preservatives', note: 'No added preservatives' },
      { id: 'msg', label: 'Added MSG', note: 'No added MSG' },
      { id: 'artificial', label: 'Artificial Colours & Flavours', note: 'Nothing artificial' },
    ],
    whyCards: [
      {
        id: 'veg-clean',
        title: '100% Vegetarian & No Palm Oil',
        description:
          'Every single Curriies4U pouch is 100% vegetarian and prepared with zero palm oil.',
        badge: '100% Veg',
        accent: 'mint',
      },
      {
        id: 'no-preservatives',
        title: 'No Added Preservatives or MSG',
        description:
          'No added preservatives, no added MSG, and no artificial colours or flavours — just honest Indian cooking.',
        badge: 'Clean Recipe',
        accent: 'tomato',
      },
      {
        id: 'ready-3-mins',
        title: 'Ready in About 3 Minutes',
        description:
          'Follow the simple heating instructions on your pouch — pan, microwave, or boiling water — and serve hot.',
        badge: '~3 Mins',
        accent: 'saffron',
      },
      {
        id: 'ghar-ka-swad',
        title: 'Ghar Ka Swad Without The Wait',
        description:
          'Crafted for travel, office lunches, hostel meals, and busy days when you crave warm Indian comfort.',
        badge: 'Homestyle',
        accent: 'aubergine',
      },
    ],
  },

  whereToBuy: {
    directCta: {
      name: 'Shop Direct on shaffufoods.in',
      subtitle: 'Full range of singles, combos & value packs directly from Shaffu Foods',
      url: 'https://www.shaffufoods.in/curriies4u/',
      badge: 'Official Store',
    },
    platforms: [
      {
        id: 'bigbasket',
        name: 'BigBasket',
        tagline: '6 Curriies4U meals available',
        url: 'https://www.bigbasket.com/pb/curriies4u/',
        badge: 'Online Grocery',
      },
      {
        id: 'instamart',
        name: 'Instamart',
        tagline: 'Quick delivery to your doorstep',
        url: 'https://instamart.in/b/curriies4u',
        badge: 'Quick Commerce',
      },
      {
        id: 'flipkart',
        name: 'Flipkart',
        tagline: 'Shop Curriies4U pouches & combos',
        url: 'https://www.flipkart.com/search?q=curriies4u',
        badge: 'Marketplace',
      },
      {
        id: 'meesho',
        name: 'Meesho',
        tagline: 'Order Curriies4U online',
        url: 'https://www.meesho.com/search?q=curriies4u',
        badge: 'Marketplace',
      },
      {
        id: 'playstore',
        name: 'Shaffu Foods App',
        tagline: 'Available on Google Play',
        url: 'https://play.google.com/store/search?q=shaffu%20foods&c=apps',
        badge: 'Android App',
      },
    ],
  },

  occasions: [
    {
      id: 'weeknights',
      title: 'Busy Weeknights',
      line: 'Skip the chopping and simmering — hot dal or paneer on the table in about 3 minutes.',
    },
    {
      id: 'hostel',
      title: 'Hostel Meals',
      line: 'Real ghar ka swad when the mess menu misses the mark. Just heat and dig in.',
    },
    {
      id: 'travel',
      title: 'Travel & Trips',
      line: 'Pack familiar, comforting 100% vegetarian Indian meals wherever the road takes you.',
    },
    {
      id: 'office',
      title: 'Office Lunches',
      line: 'Pair a 300 g pouch with rice or rotis for a warm, satisfying midday desk meal.',
    },
    {
      id: 'lateNight',
      title: 'Busy Days & Cravings',
      line: 'Ghar ka swad without the wait whenever hunger strikes between meetings or deadlines.',
    },
  ],

  // Editable placeholder stats (clearly labeled as editable in config)
  stats: [
    { id: 'range', value: 6, suffix: '', label: 'Signature Indian Meals' },
    { id: 'time', value: 3, suffix: ' min', label: 'Ready to Serve' },
    { id: 'veg', value: 100, suffix: '%', label: 'Vegetarian Range' },
    { id: 'palm', value: 0, suffix: '%', label: 'Palm Oil & Added MSG' },
  ],

  // Editable placeholder reviews (never copied from real customers)
  reviews: [
    {
      id: 'rev-1',
      name: 'Sample Review 1 (Editable)',
      role: 'Working Professional • Placeholder',
      quote:
        'Having Dal Makhani and Mutter Paneer ready in about three minutes has completely simplified my weekday dinners. Tastes comforting and warm.',
      dish: 'Dal Makhani',
    },
    {
      id: 'rev-2',
      name: 'Sample Review 2 (Editable)',
      role: 'Hostel Student • Placeholder',
      quote:
        'Punjabi Rajma and Chole pouches are my go-to during exam weeks. No palm oil and no added preservatives gives real peace of mind.',
      dish: 'Punjabi Rajma',
    },
    {
      id: 'rev-3',
      name: 'Sample Review 3 (Editable)',
      role: 'Frequent Traveller • Placeholder',
      quote:
        'Carried the Combo of 6 on a family road trip. Hyderabadi Veg Biryani and Dal Tadka felt just like home-cooked food on the go.',
      dish: 'Combo of 6',
    },
  ],

  faqs: [
    {
      id: 'faq-veg',
      question: 'Are Curriies4U meals vegetarian?',
      answer: 'Yes, the entire Curriies4U range is 100% vegetarian.',
    },
    {
      id: 'faq-preservatives',
      question: 'Are preservatives added?',
      answer:
        'No added preservatives. Curriies4U meals also have no palm oil, no added MSG, and no artificial colours or flavours.',
    },
    {
      id: 'faq-heat',
      question: 'How do I heat them?',
      answer:
        'Follow the heating instructions on your Curriies4U pouch. Your meal is ready in around 3 minutes.',
    },
    {
      id: 'faq-buy',
      question: 'Where can I buy Curriies4U?',
      answer:
        'You can shop directly on shaffufoods.in/curriies4u, or find Curriies4U on BigBasket, Instamart, Flipkart, Meesho, and the Shaffu Foods App on Google Play.',
    },
    {
      id: 'faq-combos',
      question: 'Do you offer combo packs and bulk orders?',
      answer:
        'Yes! We offer singles, curated combos of 3 and 4, and value packs of 6. For institutional, distributor, or private-label enquiries, use our For Business form or reach us on WhatsApp.',
    },
  ],

  aboutPlaceholders: {
    founderTitle: 'Founder Note (Editable Placeholder)',
    founderText:
      'Add the Shaffu Foods founder story and vision here. Curriies4U was created by Shaffu Foods to bring nutritious and delicious, 100% vegetarian Indian meals to busy homes, hostels, offices, and travellers — delivering ghar ka swad without the wait.',
    facilityTitle: 'Our Kitchen & Preparation (Editable Placeholder)',
    facilityText:
      'Replace this note with details about the Shaffu Foods kitchen and facility. Every Curriies4U pouch is prepared with no palm oil, no added preservatives, no added MSG, and no artificial colours or flavours.',
  },

  footerPolicies: [
    { label: 'Return & Refund', path: '/policy/return-refund' },
    { label: 'Shipping', path: '/policy/shipping' },
    { label: 'Terms & Conditions', path: '/policy/terms' },
    { label: 'Privacy', path: '/policy/privacy' },
    { label: 'Food Safety', path: '/policy/food-safety' },
  ],
};

export default SITE_CONFIG;

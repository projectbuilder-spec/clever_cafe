import { db } from './db.js';
import { hashPassword } from './auth.js';

interface SeedCategory {
  slug: string;
  name_en: string;
  name_kn: string;
  description_en: string;
  description_kn: string;
  image_url: string;
  sort_order: number;
}

interface SeedItem {
  category_slug: string;
  name_en: string;
  name_kn: string;
  description_en: string;
  description_kn: string;
  price_min: number;
  price_max?: number;
  sizes?: Array<{ label_en: string; label_kn: string; price: number }>;
  image_url: string;
  is_bestseller?: boolean;
  is_special?: boolean;
  sort_order: number;
}

const CATEGORIES: SeedCategory[] = [
  {
    slug: 'momos',
    name_en: 'Momos',
    name_kn: 'ಮೊಮೊಸ್',
    description_en: 'Steamed, crispy & our famous Café Special Gravy Momos',
    description_kn: 'ಸ್ಟೀಮ್ಡ್, ಕ್ರಿಸ್ಪಿ ಮತ್ತು ನಮ್ಮ ವಿಶೇಷ ಕೆಫೆ ಗ್ರೇವಿ ಮೊಮೊಸ್',
    image_url: '/images/food-wraps.jpg',
    sort_order: 1,
  },
  {
    slug: 'pasta-chinese',
    name_en: 'Pasta & Chinese',
    name_kn: 'ಪಾಸ್ತಾ ಮತ್ತು ಚೈನೀಸ್',
    description_en: 'Creamy white sauce pasta, wok-tossed noodles & Chinese favourites',
    description_kn: 'ಕ್ರೀಮಿ ವೈಟ್ ಸಾಸ್ ಪಾಸ್ತಾ, ನೂಡಲ್ಸ್ ಮತ್ತು ಚೈನೀಸ್ ತಿನಿಸುಗಳು',
    image_url: '/images/food-pasta.jpg',
    sort_order: 2,
  },
  {
    slug: 'pizza-rolls',
    name_en: 'Pizza, Rolls & Burgers',
    name_kn: 'ಪಿಜ್ಜಾ, ರೋಲ್ಸ್ ಮತ್ತು ಬರ್ಗರ್',
    description_en: 'Cheesy hand-tossed pizzas, crispy rolls, burgers & club sandwiches',
    description_kn: 'ಚೀಸಿ ಪಿಜ್ಜಾ, ಕ್ರಿಸ್ಪಿ ರೋಲ್ಸ್, ಬರ್ಗರ್ ಮತ್ತು ಕ್ಲಬ್ ಸ್ಯಾಂಡ್‌ವಿಚ್',
    image_url: '/images/hero-feast.jpg',
    sort_order: 3,
  },
  {
    slug: 'rice-bowls-paratha',
    name_en: 'Rice Bowls & Paratha',
    name_kn: 'ರೈಸ್ ಬೌಲ್ ಮತ್ತು ಪರೋಟ',
    description_en: 'Hearty rice bowls, stuffed parathas & healthy breakfast bowls',
    description_kn: 'ರುಚಿಕರ ರೈಸ್ ಬೌಲ್ಸ್, ಸ್ಟಫ್ಡ್ ಪರೋಟ ಮತ್ತು ಆರೋಗ್ಯಕರ ಬ್ರೇಕ್‌ಫಾಸ್ಟ್ ಬೌಲ್ಸ್',
    image_url: '/images/food-wraps.jpg',
    sort_order: 4,
  },
  {
    slug: 'twisto',
    name_en: 'Twisto & Fries',
    name_kn: 'ಟ್ವಿಸ್ಟೋ ಮತ್ತು ಫ್ರೈಸ್',
    description_en: 'Crispy golden twists & loaded fries with signature seasonings',
    description_kn: 'ಕ್ರಿಸ್ಪಿ ಗೋಲ್ಡನ್ ಟ್ವಿಸ್ಟೋ ಮತ್ತು ಚೀಸಿ ಫ್ರೈಸ್',
    image_url: '/images/food-wraps.jpg',
    sort_order: 5,
  },
  {
    slug: 'smoothie-bowls',
    name_en: 'Smoothie & Breakfast Bowls',
    name_kn: 'ಸ್ಮೂಥಿ ಮತ್ತು ಬ್ರೇಕ್‌ಫಾಸ್ಟ್ ಬೌಲ್',
    description_en: 'One-of-a-kind wholesome smoothie bowls in Shivamogga',
    description_kn: 'ಶಿವಮೊಗ್ಗದಲ್ಲಿ ವಿಶೇಷವಾದ ಆರೋಗ್ಯಕರ ಸ್ಮೂಥಿ ಬೌಲ್‌ಗಳು',
    image_url: '/images/clever-smoothie-bowl.webp',
    sort_order: 6,
  },
  {
    slug: 'mojito-icetea',
    name_en: 'Mojitos & Ice Tea',
    name_kn: 'ಮೊಜಿಟೊ ಮತ್ತು ಐಸ್ ಟೀ',
    description_en: 'Refreshing mint mojitos & chilled fruit-infused iced teas',
    description_kn: 'ತಂಪಾದ ಪುದೀನಾ ಮೊಜಿಟೊ ಮತ್ತು ಹಣ್ಣಿನ ಐಸ್ಡ್ ಟೀ',
    image_url: '/images/food-drinks.jpg',
    sort_order: 7,
  },
  {
    slug: 'frappes-shakes',
    name_en: 'Frappes & Signature Shakes',
    name_kn: 'ಫ್ರಾಪೆ ಮತ್ತು ಸಿಗ್ನೇಚರ್ ಶೇಕ್ಸ್',
    description_en: 'Velvety cold coffee frappes & loaded Brownie Feast shakes',
    description_kn: 'ಕ್ರೀಮಿ ಕೋಲ್ಡ್ ಕಾಫಿ ಫ್ರಾಪೆ ಮತ್ತು ಬ್ರೌನಿ ಫೀಸ್ಟ್ ಶೇಕ್ಸ್',
    image_url: '/images/food-drinks.jpg',
    sort_order: 8,
  },
  {
    slug: 'hot-beverages',
    name_en: 'Hot Beverages & Coffee',
    name_kn: 'ಬಿಸಿ ಪಾನೀಯಗಳು ಮತ್ತು ಕಾಫಿ',
    description_en: 'Freshly brewed filter coffee, hot chocolate & aromatic teas',
    description_kn: 'ತಾಜಾ ಫಿಲ್ಟರ್ ಕಾಫಿ, ಹಾಟ್ ಚಾಕೊಲೇಟ್ ಮತ್ತು ಬಿಸಿ ಚಹಾ',
    image_url: '/images/hero-feast.jpg',
    sort_order: 9,
  },
  {
    slug: 'sundae-desserts',
    name_en: 'Sundae Bowls & Sizzlers',
    name_kn: 'ಸಂಡೇ ಬೌಲ್ ಮತ್ತು ಸಿಜ್ಲರ್',
    description_en: 'Sizzling hot brownies with ice cream, Death By Chocolate & sundaes',
    description_kn: 'ಐಸ್ ಕ್ರೀಮ್ ಬ್ರೌನಿ ಸಿಜ್ಲರ್, ಡೆತ್ ಬೈ ಚಾಕೊಲೇಟ್ ಮತ್ತು ಸಂಡೇ ಬೌಲ್ಸ್',
    image_url: '/images/food-desserts.jpg',
    sort_order: 10,
  },
];

const ITEMS: SeedItem[] = [
  // MOMOS
  {
    category_slug: 'momos',
    name_en: 'Café Special Gravy Momos',
    name_kn: 'ಕೆಫೆ ಸ್ಪೆಷಲ್ ಗ್ರೇವಿ ಮೊಮೊಸ್',
    description_en: 'Our most loved signature momos simmered in rich, spiced house curry gravy.',
    description_kn: 'ನಮ್ಮ ವಿಶೇಷ ಮಸಾಲೆ ಗ್ರೇವಿಯಲ್ಲಿ ತಯಾರಿಸಿದ ಸಿಗ್ನೇಚರ್ ಮೊಮೊಸ್.',
    price_min: 149,
    image_url: '/images/food-wraps.jpg',
    is_bestseller: true,
    is_special: true,
    sort_order: 1,
  },
  {
    category_slug: 'momos',
    name_en: 'Mix Veg Momos',
    name_kn: 'ಮಿಕ್ಸ್ ವೆಜ್ ಮೊಮೊಸ್',
    description_en: 'Delicate steamed dumplings stuffed with fresh garden vegetables & herbs.',
    description_kn: 'ತಾಜಾ ತರಕಾರಿ ಮತ್ತು ಗಿಡಮೂಲಿಕೆಗಳಿಂದ ತುಂಬಿದ ಸ್ಟೀಮ್ಡ್ ಮೊಮೊಸ್.',
    price_min: 89,
    image_url: '/images/food-wraps.jpg',
    sort_order: 2,
  },
  {
    category_slug: 'momos',
    name_en: 'Paneer Momos',
    name_kn: 'ಪನೀರ್ ಮೊಮೊಸ್',
    description_en: 'Juicy cottage cheese & aromatic spice filling served with fiery red chutney.',
    description_kn: 'ಮಸಾಲೆಯುಕ್ತ ಪನೀರ್ ಹೂರಣ ಮತ್ತು ಕೆಂಪು ಚಟ್ನಿಯೊಂದಿಗೆ.',
    price_min: 119,
    image_url: '/images/food-wraps.jpg',
    is_bestseller: true,
    sort_order: 3,
  },
  {
    category_slug: 'momos',
    name_en: 'Corn Cheese Momos',
    name_kn: 'ಕಾರ್ನ್ ಚೀಸ್ ಮೊಮೊಸ್',
    description_en: 'Sweet golden corn and melted mozzarella folded into soft steamed momos.',
    description_kn: 'ಸಿಹಿ ಜೋಳ ಮತ್ತು ಕರಗಿದ ಚೀಸ್ ತುಂಬಿದ ರುಚಿಕರ ಮೊಮೊಸ್.',
    price_min: 139,
    image_url: '/images/food-wraps.jpg',
    sort_order: 4,
  },
  {
    category_slug: 'momos',
    name_en: 'Mushroom Chilli Momos',
    name_kn: 'ಮಶ್ರೂಮ್ ಚಿಲ್ಲಿ ಮೊಮೊಸ್',
    description_en: 'Wok-tossed mushroom momos glazed in spicy Indo-Chinese chilli sauce.',
    description_kn: 'ಮಶ್ರೂಮ್ ಮತ್ತು ಸ್ಪೈಸಿ ಚಿಲ್ಲಿ ಸಾಸ್‌ನಲ್ಲಿ ಟಾಸ್ ಮಾಡಿದ ಮೊಮೊಸ್.',
    price_min: 149,
    image_url: '/images/food-wraps.jpg',
    sort_order: 5,
  },

  // PASTA & CHINESE
  {
    category_slug: 'pasta-chinese',
    name_en: 'Creamy White Sauce Pasta',
    name_kn: 'ಕ್ರೀಮಿ ವೈಟ್ ಸಾಸ್ ಪಾಸ್ತಾ',
    description_en: 'Guest-favourite penne tossed in velvety Alfredo cream, sweet corn, herbs & parmesan.',
    description_kn: 'ಅತಿಥಿಗಳ ಮೆಚ್ಚಿನ ಕ್ರೀಮಿ ಆಲ್ಫ್ರೆಡೋ ವೈಟ್ ಸಾಸ್ ಪಾಸ್ತಾ.',
    price_min: 179,
    image_url: '/images/food-pasta.jpg',
    is_bestseller: true,
    is_special: true,
    sort_order: 1,
  },
  {
    category_slug: 'pasta-chinese',
    name_en: 'Pink Sauce Arrabbiata Pasta',
    name_kn: 'ಪಿಂಕ್ ಸಾಸ್ ಪಾಸ್ತಾ',
    description_en: 'Rich fusion of tangy tomato basil sauce and smooth cream with olives.',
    description_kn: 'ಟೊಮೆಟೊ ಮತ್ತು ಕ್ರೀಮ್ ಸಾಸ್ ಮಿಶ್ರಣದ ರುಚಿಕರ ಪಿಂಕ್ ಸಾಸ್ ಪಾಸ್ತಾ.',
    price_min: 189,
    image_url: '/images/food-pasta.jpg',
    sort_order: 2,
  },
  {
    category_slug: 'pasta-chinese',
    name_en: 'Veg Hakka Noodles',
    name_kn: 'ವೆಜ್ ಹಕ್ಕಾ ನೂಡಲ್ಸ್',
    description_en: 'Smoky street-style wok-tossed noodles with crunchy veggies & soy.',
    description_kn: 'ತಾಜಾ ತರಕಾರಿಗಳೊಂದಿಗೆ ವೋಕ್-ಟಾಸ್ ಮಾಡಿದ ಹಕ್ಕಾ ನೂಡಲ್ಸ್.',
    price_min: 149,
    image_url: '/images/food-pasta.jpg',
    is_bestseller: true,
    sort_order: 3,
  },
  {
    category_slug: 'pasta-chinese',
    name_en: 'Schezwan Fried Rice',
    name_kn: 'ಶೆಜ್ವಾನ್ ಫ್ರೈಡ್ ರೈಸ್',
    description_en: 'Fiery house-made Schezwan rice tossed with spring onions & peppers.',
    description_kn: 'ಮಸಾಲೆಯುಕ್ತ ಶೆಜ್ವಾನ್ ಸಾಸ್ ಮತ್ತು ತರಕಾರಿಗಳ ಫ್ರೈಡ್ ರೈಸ್.',
    price_min: 159,
    image_url: '/images/food-pasta.jpg',
    sort_order: 4,
  },
  {
    category_slug: 'pasta-chinese',
    name_en: 'Crispy Paneer Manchurian',
    name_kn: 'ಕ್ರಿಸ್ಪಿ ಪನೀರ್ ಮಂಚೂರಿಯನ್',
    description_en: 'Golden fried paneer cubes tossed in tangy garlic-soy Manchurian glaze.',
    description_kn: 'ಗರಿಗರಿಯಾದ ಪನೀರ್ ತುಂಡುಗಳು ಮಂಚೂರಿಯನ್ ಸಾಸ್‌ನೊಂದಿಗೆ.',
    price_min: 179,
    image_url: '/images/food-pasta.jpg',
    sort_order: 5,
  },

  // PIZZA, ROLLS & BURGERS
  {
    category_slug: 'pizza-rolls',
    name_en: 'Clever Farmhouse Cheese Pizza',
    name_kn: 'ಕ್ಲೆವರ್ ಫಾರ್ಮ್‌ಹೌಸ್ ಚೀಸ್ ಪಿಜ್ಜಾ',
    description_en: 'Loaded with bell peppers, sweet corn, olives, jalapenos & gooey mozzarella.',
    description_kn: 'ತರಕಾರಿ, ಸ್ವೀಟ್ ಕಾರ್ನ್ ಮತ್ತು ಮೊಝರೆಲ್ಲಾ ಚೀಸ್ ತುಂಬಿದ ಪಿಜ್ಜಾ.',
    price_min: 199,
    price_max: 299,
    sizes: [
      { label_en: 'Regular (7")', label_kn: 'ರೆಗ್ಯುಲರ್ (7")', price: 199 },
      { label_en: 'Large (10")', label_kn: 'ಲಾರ್ಜ್ (10")', price: 299 },
    ],
    image_url: '/images/hero-feast.jpg',
    is_bestseller: true,
    sort_order: 1,
  },
  {
    category_slug: 'pizza-rolls',
    name_en: 'Classic Margherita Pizza',
    name_kn: 'ಕ್ಲಾಸಿಕ್ ಮಾರ್ಗರಿಟಾ ಪಿಜ್ಜಾ',
    description_en: 'Crisp hand-tossed crust topped with rich tomato sauce, basil & mozzarella.',
    description_kn: 'ಟೊಮೆಟೊ ಸಾಸ್, ತುಳಸಿ ಮತ್ತು ಚೀಸ್‌ನೊಂದಿಗೆ ಕ್ಲಾಸಿಕ್ ಪಿಜ್ಜಾ.',
    price_min: 149,
    price_max: 229,
    sizes: [
      { label_en: 'Regular (7")', label_kn: 'ರೆಗ್ಯುಲರ್ (7")', price: 149 },
      { label_en: 'Large (10")', label_kn: 'ಲಾರ್ಜ್ (10")', price: 229 },
    ],
    image_url: '/images/hero-feast.jpg',
    sort_order: 2,
  },
  {
    category_slug: 'pizza-rolls',
    name_en: 'Paneer Tikka Roll',
    name_kn: 'ಪನೀರ್ ಟಿಕ್ಕಾ ರೋಲ್',
    description_en: 'Smoky grilled paneer tikka, crunchy slaw & mint mayo wrapped warm.',
    description_kn: 'ಗ್ರಿಲ್ಡ್ ಪನೀರ್ ಟಿಕ್ಕಾ ಮತ್ತು ಪುದೀನಾ ಸಾಸ್ ತುಂಬಿದ ರೋಲ್.',
    price_min: 129,
    image_url: '/images/food-wraps.jpg',
    is_bestseller: true,
    sort_order: 3,
  },
  {
    category_slug: 'pizza-rolls',
    name_en: 'Triple Decker Club Sandwich',
    name_kn: 'ಟ್ರಿಪಲ್ ಡೆಕ್ಕರ್ ಕ್ಲಬ್ ಸ್ಯಾಂಡ್‌ವಿಚ್',
    description_en: 'Toasted 3-layer sandwich stacked with veggies, cheese slice & house dressing.',
    description_kn: 'ಮೂರು ಪದರಗಳ ಗ್ರಿಲ್ಡ್ ತರಕಾರಿ ಮತ್ತು ಚೀಸ್ ಸ್ಯಾಂಡ್‌ವಿಚ್.',
    price_min: 139,
    image_url: '/images/food-wraps.jpg',
    sort_order: 4,
  },
  {
    category_slug: 'pizza-rolls',
    name_en: 'Crispy Herb Burger',
    name_kn: 'ಕ್ರಿಸ್ಪಿ ಹರ್ಬ್ ಬರ್ಗರ್',
    description_en: 'Golden herb-crusted patty with lettuce, tomato, melted cheese & tangy sauce.',
    description_kn: 'ಗರಿಗರಿಯಾದ ವೆಜ್ ಪ್ಯಾಟಿ, ಚೀಸ್ ಮತ್ತು ತಾಜಾ ಸಲಾಡ್ ಬರ್ಗರ್.',
    price_min: 119,
    image_url: '/images/food-wraps.jpg',
    sort_order: 5,
  },

  // RICE BOWLS & PARATHA
  {
    category_slug: 'rice-bowls-paratha',
    name_en: 'Paneer Butter Masala Bowl',
    name_kn: 'ಪನೀರ್ ಬಟರ್ ಮಸಾಲಾ ಬೌಲ್',
    description_en: 'Creamy rich paneer butter masala served over fragrant jeera rice.',
    description_kn: 'ಜೀರಾ ರೈಸ್ ಜೊತೆಗೆ ಕ್ರೀಮಿ ಪನೀರ್ ಬಟರ್ ಮಸಾಲಾ ಬೌಲ್.',
    price_min: 179,
    image_url: '/images/food-pasta.jpg',
    is_special: true,
    sort_order: 1,
  },
  {
    category_slug: 'rice-bowls-paratha',
    name_en: 'Paneer Paratha',
    name_kn: 'ಪನೀರ್ ಪರೋಟ',
    description_en: 'Flaky whole-wheat paratha stuffed with spiced paneer, served with curd & pickle.',
    description_kn: 'ಮಸಾಲೆ ಪನೀರ್ ತುಂಬಿದ ಬಿಸಿ ಪರೋಟ, ಮೊಸರು ಮತ್ತು ಉಪ್ಪಿನಕಾಯಿಯೊಂದಿಗೆ.',
    price_min: 149,
    image_url: '/images/food-wraps.jpg',
    sort_order: 2,
  },
  {
    category_slug: 'rice-bowls-paratha',
    name_en: 'Gobi Paratha',
    name_kn: 'ಗೋಬಿ ಪರೋಟ',
    description_en: 'Homestyle stuffed cauliflower paratha served hot with butter & curd.',
    description_kn: 'ಹೂಕೋಸು ಮಸಾಲೆ ತುಂಬಿದ ಬಿಸಿ ಗೋಬಿ ಪರೋಟ.',
    price_min: 139,
    image_url: '/images/food-wraps.jpg',
    sort_order: 3,
  },
  {
    category_slug: 'rice-bowls-paratha',
    name_en: 'Aloo Paratha',
    name_kn: 'ಆಲೂ ಪರೋಟ',
    description_en: 'Classic spiced potato stuffed paratha topped with melting butter.',
    description_kn: 'ಬೆಣ್ಣೆ ಮತ್ತು ಮಸಾಲೆ ಆಲೂಗಡ್ಡೆ ತುಂಬಿದ ಕ್ಲಾಸಿಕ್ ಆಲೂ ಪರೋಟ.',
    price_min: 129,
    image_url: '/images/food-wraps.jpg',
    sort_order: 4,
  },

  // TWISTO
  {
    category_slug: 'twisto',
    name_en: 'Plain Twisto',
    name_kn: 'ಪ್ಲೇನ್ ಟ್ವಿಸ್ಟೋ',
    description_en: 'Crispy golden spiral fries lightly dusted with sea salt.',
    description_kn: 'ಗರಿಗರಿಯಾದ ಗೋಲ್ಡನ್ ಸ್ಪ್ರಿಂಗ್ ಪೊಟಾಟೊ ಟ್ವಿಸ್ಟೋ.',
    price_min: 69,
    image_url: '/images/food-wraps.jpg',
    sort_order: 1,
  },
  {
    category_slug: 'twisto',
    name_en: 'Masala Twisto',
    name_kn: 'ಮಸಾಲಾ ಟ್ವಿಸ್ಟೋ',
    description_en: 'Crunchy potato twisto tossed in our tangy house chaat masala.',
    description_kn: 'ಚಾಟ್ ಮಸಾಲಾ ಸಿಂಪಡಿಸಿದ ಗರಿಗರಿಯಾದ ಮಸಾಲಾ ಟ್ವಿಸ್ಟೋ.',
    price_min: 89,
    image_url: '/images/food-wraps.jpg',
    sort_order: 2,
  },
  {
    category_slug: 'twisto',
    name_en: 'Peri Peri Twisto',
    name_kn: 'ಪೆರಿ ಪೆರಿ ಟ್ವಿಸ್ಟೋ',
    description_en: 'Fiery peri-peri dusted spiral fries with creamy dip.',
    description_kn: 'ಸ್ಪೈಸಿ ಪೆರಿ ಪೆರಿ ಮಸಾಲಾ ಮತ್ತು ಡಿಪ್ ಜೊತೆಗೆ ಟ್ವಿಸ್ಟೋ.',
    price_min: 99,
    image_url: '/images/food-wraps.jpg',
    is_bestseller: true,
    sort_order: 3,
  },
  {
    category_slug: 'twisto',
    name_en: 'Cheese Twisto',
    name_kn: 'ಚೀಸ್ ಟ್ವಿಸ್ಟೋ',
    description_en: 'Crispy twisto drizzled generously with warm melted cheddar cheese sauce.',
    description_kn: 'ಕರಗಿದ ಚೀಸ್ ಸಾಸ್‌ನೊಂದಿಗೆ ಲೋಡೆಡ್ ಚೀಸ್ ಟ್ವಿಸ್ಟೋ.',
    price_min: 119,
    image_url: '/images/food-wraps.jpg',
    sort_order: 4,
  },

  // SMOOTHIE & BREAKFAST BOWLS
  {
    category_slug: 'smoothie-bowls',
    name_en: 'Strawberry Dream Bowl',
    name_kn: 'ಸ್ಟ್ರಾಬೆರಿ ಡ್ರೀಮ್ ಬೌಲ್',
    description_en: 'Wholesome chilled strawberry smoothie bowl topped with granola, seeds & fresh fruits.',
    description_kn: 'ಗ್ರಾನೋಲಾ, ಬೀಜಗಳು ಮತ್ತು ತಾಜಾ ಹಣ್ಣುಗಳೊಂದಿಗೆ ಸ್ಟ್ರಾಬೆರಿ ಬ್ರೇಕ್‌ಫಾಸ್ಟ್ ಬೌಲ್.',
    price_min: 179,
    image_url: '/images/food-desserts.jpg',
    is_special: true,
    sort_order: 1,
  },
  {
    category_slug: 'smoothie-bowls',
    name_en: 'Mango Banana Masala Bowl',
    name_kn: 'ಮ್ಯಾಂಗೋ ಬನಾನಾ ಮಸಾಲಾ ಬೌಲ್',
    description_en: 'Creamy tropical mango-banana blend with crunchy nuts & chia seeds.',
    description_kn: 'ಮಾವಿನಹಣ್ಣು, ಬಾಳೆಹಣ್ಣು ಮತ್ತು ನಟ್ಸ್‌ನೊಂದಿಗೆ ಪೌಷ್ಟಿಕ ಬೌಲ್.',
    price_min: 169,
    image_url: '/images/food-desserts.jpg',
    sort_order: 2,
  },
  {
    category_slug: 'smoothie-bowls',
    name_en: 'Beet Berry Smoothie Bowl',
    name_kn: 'ಬೀಟ್ ಬೆರ್ರಿ ಸ್ಮೂಥಿ ಬೌಲ್',
    description_en: 'Antioxidant-rich beetroot & berry breakfast bowl — one of a kind in Shivamogga.',
    description_kn: 'ಬೀಟ್‌ರೂಟ್ ಮತ್ತು ಬೆರ್ರಿಗಳ ಆರೋಗ್ಯಕರ ಸ್ಮೂಥಿ ಬೌಲ್.',
    price_min: 169,
    image_url: '/images/food-desserts.jpg',
    sort_order: 3,
  },

  // MOJITOS & ICE TEA
  {
    category_slug: 'mojito-icetea',
    name_en: 'Virgin Mojito',
    name_kn: 'ವರ್ಜಿನ್ ಮೊಜಿಟೊ',
    description_en: 'Classic muddled fresh mint, lime & sparkling fizz over crushed ice.',
    description_kn: 'ತಾಜಾ ಪುದೀನಾ ಮತ್ತು ನಿಂಬೆ ರಸದ ತಂಪಾದ ವರ್ಜಿನ್ ಮೊಜಿಟೊ.',
    price_min: 89,
    image_url: '/images/food-drinks.jpg',
    is_bestseller: true,
    sort_order: 1,
  },
  {
    category_slug: 'mojito-icetea',
    name_en: 'Blue Lagoon',
    name_kn: 'ಬ್ಲೂ ಲಗೂನ್',
    description_en: 'Vibrant electric blue curacao citrus cooler with mint & lemon.',
    description_kn: 'ನೀಲಿ ಬಣ್ಣದ ತಂಪಾದ ಬ್ಲೂ ಲಗೂನ್ ಮೊಜಿಟೊ.',
    price_min: 99,
    image_url: '/images/food-drinks.jpg',
    sort_order: 2,
  },
  {
    category_slug: 'mojito-icetea',
    name_en: 'Green Apple Mojito',
    name_kn: 'ಗ್ರೀನ್ ಆಪಲ್ ಮೊಜಿಟೊ',
    description_en: 'Crisp green apple fizz balanced with mint leaves & lime.',
    description_kn: 'ಹಸಿರು ಸೇಬು ಮತ್ತು ಪುದೀನಾ ಸುವಾಸನೆಯ ತಂಪು ಪಾನೀಯ.',
    price_min: 99,
    image_url: '/images/food-drinks.jpg',
    sort_order: 3,
  },
  {
    category_slug: 'mojito-icetea',
    name_en: 'Passion Fruit / Spicy Mango / Blueberry Mojito',
    name_kn: 'ಪ್ಯಾಶನ್ ಫ್ರೂಟ್ / ಸ್ಪೈಸಿ ಮ್ಯಾಂಗೋ / ಬ್ಲೂಬೆರ್ರಿ ಮೊಜಿಟೊ',
    description_en: 'Choose your favourite tropical or tangy berry mojito refresher.',
    description_kn: 'ನಿಮ್ಮ ನೆಚ್ಚಿನ ಫ್ಲೇವರ್‌ನ ವಿಶೇಷ ಹಣ್ಣಿನ ಮೊಜಿಟೊ.',
    price_min: 99,
    image_url: '/images/food-drinks.jpg',
    sort_order: 4,
  },
  {
    category_slug: 'mojito-icetea',
    name_en: 'Lemon / Peach / Mint / Green Apple Ice Tea',
    name_kn: 'ಲೆಮನ್ / ಪೀಚ್ / ಮಿಂಟ್ ಐಸ್ ಟೀ',
    description_en: 'Slow-brewed chilled iced tea infused with your choice of citrus or fruit.',
    description_kn: 'ತಂಪಾದ ನಿಂಬೆ, ಪೀಚ್, ಪುದೀನಾ ಅಥವಾ ಗ್ರೀನ್ ಆಪಲ್ ಐಸ್ಡ್ ಟೀ.',
    price_min: 89,
    image_url: '/images/food-drinks.jpg',
    sort_order: 5,
  },

  // FRAPPES & SIGNATURE SHAKES
  {
    category_slug: 'frappes-shakes',
    name_en: 'Cold Coffee Frappe',
    name_kn: 'ಕೋಲ್ಡ್ ಕಾಫಿ ಫ್ರಾಪೆ',
    description_en: 'Smooth ice-blended espresso frappe with rich creamy foam.',
    description_kn: 'ನೊರೆಯಿಂದ ಕೂಡಿದ ತಂಪಾದ ಕ್ಲಾಸಿಕ್ ಕೋಲ್ಡ್ ಕಾಫಿ ಫ್ರಾಪೆ.',
    price_min: 89,
    image_url: '/images/food-drinks.jpg',
    is_bestseller: true,
    sort_order: 1,
  },
  {
    category_slug: 'frappes-shakes',
    name_en: 'Hazelnut Coffee Frappe',
    name_kn: 'ಹ್ಯಾಝೆಲ್‌ನಟ್ ಕಾಫಿ ಫ್ರಾಪೆ',
    description_en: 'Roasted hazelnut notes blended with bold espresso and chilled milk.',
    description_kn: 'ಹುರಿದ ಹ್ಯಾಝೆಲ್‌ನಟ್ ಸುವಾಸನೆಯ ಕ್ರೀಮಿ ಕಾಫಿ ಫ್ರಾಪೆ.',
    price_min: 109,
    image_url: '/images/food-drinks.jpg',
    is_special: true,
    sort_order: 2,
  },
  {
    category_slug: 'frappes-shakes',
    name_en: 'Caramel / Chocolate Coffee Frappe',
    name_kn: 'ಕ್ಯಾರಮೆಲ್ / ಚಾಕೊಲೇಟ್ ಕಾಫಿ ಫ್ರಾಪೆ',
    description_en: 'Rich espresso frappe swirled with buttery caramel or dark chocolate.',
    description_kn: 'ಕ್ಯಾರಮೆಲ್ ಅಥವಾ ಚಾಕೊಲೇಟ್ ಸಾಸ್ ಮಿಶ್ರಿತ ಕೋಲ್ಡ್ ಕಾಫಿ ಫ್ರಾಪೆ.',
    price_min: 99,
    image_url: '/images/food-drinks.jpg',
    sort_order: 3,
  },
  {
    category_slug: 'frappes-shakes',
    name_en: 'Brownie Feast Signature Shake',
    name_kn: 'ಬ್ರೌನಿ ಫೀಸ್ಟ್ ಸಿಗ್ನೇಚರ್ ಶೇಕ್',
    description_en: 'Our signature thick chocolate shake loaded with fudge brownie chunks & cream.',
    description_kn: 'ಬ್ರೌನಿ ತುಂಡುಗಳು ಮತ್ತು ಚಾಕೊಲೇಟ್ ಕ್ರೀಮ್ ತುಂಬಿದ ಸಿಗ್ನೇಚರ್ ಶೇಕ್.',
    price_min: 149,
    image_url: '/images/food-drinks.jpg',
    is_bestseller: true,
    is_special: true,
    sort_order: 4,
  },
  {
    category_slug: 'frappes-shakes',
    name_en: 'KitKat / Oreo & Candy Shake',
    name_kn: 'ಕಿಟ್‌ಕ್ಯಾಟ್ / ಓರಿಯೋ ಶೇಕ್',
    description_en: 'Crunchy KitKat or Oreo cookies spun into a thick vanilla-chocolate shake.',
    description_kn: 'ಕಿಟ್‌ಕ್ಯಾಟ್ ಅಥವಾ ಓರಿಯೋ ಬಿಸ್ಕೆಟ್‌ಗಳಿಂದ ಮಾಡಿದ ಗಟ್ಟಿ ಶೇಕ್.',
    price_min: 129,
    image_url: '/images/food-drinks.jpg',
    sort_order: 5,
  },

  // HOT BEVERAGES
  {
    category_slug: 'hot-beverages',
    name_en: 'Filter Coffee',
    name_kn: 'ಫಿಲ್ಟರ್ ಕಾಫಿ',
    description_en: 'Authentic South Indian frothy filter coffee brewed fresh to order.',
    description_kn: 'ತಾಜಾ ಮತ್ತು ಸುವಾಸನೆಯುಕ್ತ ದಕ್ಷಿಣ ಭಾರತದ ಫಿಲ್ಟರ್ ಕಾಫಿ.',
    price_min: 35,
    image_url: '/images/hero-feast.jpg',
    is_bestseller: true,
    sort_order: 1,
  },
  {
    category_slug: 'hot-beverages',
    name_en: 'Classic Hot Coffee',
    name_kn: 'ಕ್ಲಾಸಿಕ್ ಹಾಟ್ ಕಾಫಿ',
    description_en: 'Warm, comforting cafe-style milk coffee.',
    description_kn: 'ಬಿಸಿ ಮತ್ತು ರುಚಿಕರವಾದ ಕ್ಲಾಸಿಕ್ ಕೆಫೆ ಕಾಫಿ.',
    price_min: 30,
    image_url: '/images/hero-feast.jpg',
    sort_order: 2,
  },
  {
    category_slug: 'hot-beverages',
    name_en: 'Tea / Lemon Tea / Green Tea',
    name_kn: 'ಟೀ / ಲೆಮನ್ ಟೀ / ಗ್ರೀನ್ ಟೀ',
    description_en: 'Steaming hot masala chai, zesty lemon tea or soothing green tea.',
    description_kn: 'ಬಿಸಿ ಮಸಾಲಾ ಟೀ, ನಿಂಬೆ ಟೀ ಅಥವಾ ಗ್ರೀನ್ ಟೀ.',
    price_min: 25,
    price_max: 30,
    sizes: [
      { label_en: 'Classic Tea', label_kn: 'ಕ್ಲಾಸಿಕ್ ಟೀ', price: 25 },
      { label_en: 'Lemon / Green Tea', label_kn: 'ಲೆಮನ್ / ಗ್ರೀನ್ ಟೀ', price: 30 },
    ],
    image_url: '/images/hero-feast.jpg',
    sort_order: 3,
  },
  {
    category_slug: 'hot-beverages',
    name_en: 'Rich Hot Chocolate',
    name_kn: 'ರಿಚ್ ಹಾಟ್ ಚಾಕೊಲೇಟ್',
    description_en: 'Velvety melted dark chocolate steamed with creamy milk.',
    description_kn: 'ಬಿಸಿ ಹಾಲಿನೊಂದಿಗೆ ಕರಗಿಸಿದ ಗಟ್ಟಿ ಡಾರ್ಕ್ ಚಾಕೊಲೇಟ್.',
    price_min: 99,
    image_url: '/images/food-desserts.jpg',
    sort_order: 4,
  },

  // SUNDAE BOWLS & SIZZLERS
  {
    category_slug: 'sundae-desserts',
    name_en: 'Ice Cream Brownie Sizzler',
    name_kn: 'ಐಸ್ ಕ್ರೀಮ್ ಬ್ರೌನಿ ಸಿಜ್ಲರ್',
    description_en: 'Warm fudgy brownie on a sizzling platter with vanilla ice cream & hot chocolate sauce.',
    description_kn: 'ಬಿಸಿ ಸಿಜ್ಲಿಂಗ್ ತಟ್ಟೆಯಲ್ಲಿ ಬ್ರೌನಿ, ವೆನಿಲ್ಲಾ ಐಸ್ ಕ್ರೀಮ್ ಮತ್ತು ಚಾಕೊಲೇಟ್ ಸಾಸ್.',
    price_min: 179,
    image_url: '/images/food-desserts.jpg',
    is_bestseller: true,
    is_special: true,
    sort_order: 1,
  },
  {
    category_slug: 'sundae-desserts',
    name_en: 'Death By Chocolate Sundae',
    name_kn: 'ಡೆತ್ ಬೈ ಚಾಕೊಲೇಟ್ ಸಂಡೇ',
    description_en: 'Multi-layered chocolate cake, ice cream, hot fudge, nuts & choco chips.',
    description_kn: 'ಚಾಕೊಲೇಟ್ ಕೇಕ್, ಐಸ್ ಕ್ರೀಮ್, ಹಾಟ್ ಫಡ್ಜ್ ಮತ್ತು ನಟ್ಸ್‌ಗಳ ಮಹಾ ಸಂಡೇ.',
    price_min: 159,
    image_url: '/images/food-desserts.jpg',
    is_bestseller: true,
    sort_order: 2,
  },
  {
    category_slug: 'sundae-desserts',
    name_en: 'Hot & Loaded Sundae Bowl',
    name_kn: 'ಹಾಟ್ ಅಂಡ್ ಲೋಡೆಡ್ ಸಂಡೇ',
    description_en: 'Creamy scoops topped with warm chocolate fudge, brownies & roasted nuts.',
    description_kn: 'ಬಿಸಿ ಚಾಕೊಲೇಟ್ ಫಡ್ಜ್ ಮತ್ತು ಬ್ರೌನಿ ತುಂಡುಗಳೊಂದಿಗೆ ಸಂಡೇ ಬೌಲ್.',
    price_min: 139,
    image_url: '/images/food-desserts.jpg',
    sort_order: 3,
  },
  {
    category_slug: 'sundae-desserts',
    name_en: 'Chocolate Fudge Bowl',
    name_kn: 'ಚಾಕೊಲೇಟ್ ಫಡ್ಜ್ ಬೌಲ್',
    description_en: 'Classic chocolate ice cream sundae drenched in thick fudge sauce.',
    description_kn: 'ಗಟ್ಟಿ ಚಾಕೊಲೇಟ್ ಫಡ್ಜ್ ಸಾಸ್‌ನೊಂದಿಗೆ ಕ್ಲಾಸಿಕ್ ಐಸ್ ಕ್ರೀಮ್ ಬೌಲ್.',
    price_min: 129,
    image_url: '/images/food-desserts.jpg',
    sort_order: 4,
  },
];

export function seedIfEmpty(): void {
  const userCount = (db.prepare('SELECT COUNT(*) as c FROM users').get() as { c: number }).c;
  if (userCount === 0) {
    const insertUser = db.prepare(
      'INSERT INTO users (username, password_hash, role, display_name) VALUES (?, ?, ?, ?)'
    );
    insertUser.run('admin', hashPassword('CafeAdmin@2026'), 'admin', 'Clever Cafe Admin');
    insertUser.run('staff', hashPassword('CafeStaff@2026'), 'staff', 'Clever Cafe Staff');
  }

  const catCount = (db.prepare('SELECT COUNT(*) as c FROM categories').get() as { c: number }).c;
  if (catCount === 0) {
    const insertCat = db.prepare(`
      INSERT INTO categories (slug, name_en, name_kn, description_en, description_kn, image_url, sort_order)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);
    for (const c of CATEGORIES) {
      insertCat.run(c.slug, c.name_en, c.name_kn, c.description_en, c.description_kn, c.image_url, c.sort_order);
    }

    const getCatId = db.prepare('SELECT id FROM categories WHERE slug = ?');
    const insertItem = db.prepare(`
      INSERT INTO menu_items (
        category_id, name_en, name_kn, description_en, description_kn,
        price_min, price_max, sizes_json, image_url, is_veg, is_bestseller, is_special, sort_order
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?, ?)
    `);

    for (const item of ITEMS) {
      const cat = getCatId.get(item.category_slug) as { id: number } | undefined;
      if (!cat) continue;
      insertItem.run(
        cat.id,
        item.name_en,
        item.name_kn,
        item.description_en,
        item.description_kn,
        item.price_min,
        item.price_max ?? null,
        JSON.stringify(item.sizes ?? []),
        item.image_url,
        item.is_bestseller ? 1 : 0,
        item.is_special ? 1 : 0,
        item.sort_order
      );
    }
  }

  // Seed signature combos if empty
  const comboCount = (db.prepare('SELECT COUNT(*) as c FROM combos').get() as { c: number }).c;
  if (comboCount === 0) {
    const insertCombo = db.prepare(`
      INSERT INTO combos (title_en, title_kn, description_en, description_kn, items_text_en, items_text_kn, price, image_url, is_active)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1)
    `);
    insertCombo.run(
      'Momos & Mojito Hangout',
      'ಮೊಮೊಸ್ ಮತ್ತು ಮೊಜಿಟೊ ಕಾಂಬೊ',
      'Our #1 crowd-pleaser pairing for cozy evening catch-ups & board games.',
      'ಸ್ನೇಹಿತರೊಂದಿಗೆ ಸಂಜೆಯ ಹ್ಯಾಂಗ್‌ಔಟ್‌ಗೆ ಅತ್ಯುತ್ತಮ ಕಾಂಬೊ.',
      'Café Special Gravy Momos + Virgin Mojito',
      'ಕೆಫೆ ಸ್ಪೆಷಲ್ ಗ್ರೇವಿ ಮೊಮೊಸ್ + ವರ್ಜಿನ್ ಮೊಜಿಟೊ',
      219,
      '/images/food-wraps.jpg'
    );
    insertCombo.run(
      'Brownie Feast & Frappe Duo',
      'ಬ್ರೌನಿ ಫೀಸ್ಟ್ ಮತ್ತು ಫ್ರಾಪೆ ಕಾಂಬೊ',
      'Sweet indulgence with our famous sizzling brownie & chilled coffee frappe.',
      'ಬಿಸಿ ಬ್ರೌನಿ ಸಿಜ್ಲರ್ ಮತ್ತು ತಂಪಾದ ಕೋಲ್ಡ್ ಕಾಫಿ ಫ್ರಾಪೆ.',
      'Ice Cream Brownie Sizzler + Cold Coffee Frappe',
      'ಐಸ್ ಕ್ರೀಮ್ ಬ್ರೌನಿ ಸಿಜ್ಲರ್ + ಕೋಲ್ಡ್ ಕಾಫಿ ಫ್ರಾಪೆ',
      249,
      '/images/food-desserts.jpg'
    );
    insertCombo.run(
      'Pasta, Twisto & Coffee Trio',
      'ಪಾಸ್ತಾ, ಟ್ವಿಸ್ಟೋ ಮತ್ತು ಕಾಫಿ ಕಾಂಬೊ',
      'Complete café meal with creamy white sauce pasta, crispy twisto & filter coffee.',
      'ವೈಟ್ ಸಾಸ್ ಪಾಸ್ತಾ, ಪೆರಿ ಪೆರಿ ಟ್ವಿಸ್ಟೋ ಮತ್ತು ಫಿಲ್ಟರ್ ಕಾಫಿ.',
      'Creamy White Sauce Pasta + Peri Peri Twisto + Filter Coffee',
      'ವೈಟ್ ಸಾಸ್ ಪಾಸ್ತಾ + ಪೆರಿ ಪೆರಿ ಟ್ವಿಸ್ಟೋ + ಫಿಲ್ಟರ್ ಕಾಫಿ',
      289,
      '/images/food-pasta.jpg'
    );
  }

  // Seed promo banner if empty
  const bannerCount = (db.prepare('SELECT COUNT(*) as c FROM banners').get() as { c: number }).c;
  if (bannerCount === 0) {
    db.prepare(`
      INSERT INTO banners (title_en, title_kn, subtitle_en, subtitle_kn, badge_en, badge_kn, cta_text_en, cta_text_kn, cta_link, is_active)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 1)
    `).run(
      'Birthday Party Hall with Projector & Sound System',
      'ಪ್ರೊಜೆಕ್ಟರ್ ಮತ್ತು ಸೌಂಡ್ ಸಿಸ್ಟಮ್‌ನೊಂದಿಗೆ ಬರ್ತ್‌ಡೇ ಪಾರ್ಟಿ ಹಾಲ್',
      'Celebrate birthdays, college farewells, and private screenings on the 3rd floor at Hudco Circle, Vinoba Nagara.',
      'ಹುಡ್ಕೋ ಸರ್ಕಲ್, ವಿನೋಬ ನಗರದ 3ನೇ ಮಹಡಿಯಲ್ಲಿ ಹುಟ್ಟುಹಬ್ಬ ಮತ್ತು ಖಾಸಗಿ ಕಾರ್ಯಕ್ರಮಗಳನ್ನು ಆಚರಿಸಿ.',
      'PARTY HALL AVAILABLE',
      'ಪಾರ್ಟಿ ಹಾಲ್ ಲಭ್ಯವಿದೆ',
      'Book Party Hall',
      'ಹಾಲ್ ಬುಕ್ ಮಾಡಿ',
      '#events'
    );
  }

  // Seed genuine Google reviews if empty
  const reviewCount = (db.prepare('SELECT COUNT(*) as c FROM reviews').get() as { c: number }).c;
  if (reviewCount === 0) {
    const insertReview = db.prepare(
      'INSERT INTO reviews (customer_name, rating, comment, is_approved) VALUES (?, ?, ?, 1)'
    );
    insertReview.run(
      'Shwetank Panwar',
      5,
      'The food and ambience were amazing. We loved their signature momos with curry. The ice cream brownie sizzler was also delicious. Their breakfast bowl options are also one of a kind in Shimoga and pretty good if you want to have some healthy breakfast.'
    );
    insertReview.run(
      'jaanu 0211',
      5,
      'Clever Cafe — definitely worth the climb! Such a cute little café with the most aesthetic ambience, cozy vibes, nature-themed decor, and board games to enjoy with friends.'
    );
    insertReview.run(
      'waseem najam',
      5,
      'Awesome taste, nice atmosphere, my children enjoyed lots! Great hospitality and delicious momos, white sauce pasta & coffee.'
    );
  }

  const defaultSettings: Record<string, string> = {
    cafe_name_en: 'Clever Cafe',
    cafe_name_kn: 'ಕ್ಲೆವರ್ ಕೆಫೆ',
    tagline_en: 'Cozy Vibes • Great Food',
    tagline_kn: 'ಕೋಝಿ ವೈಬ್ಸ್ • ರುಚಿಕರ ಆಹಾರ',
    rating: '4.7',
    review_count: '158',
    price_range: '₹200–400',
    hero_eyebrow_en: 'HUDCO CIRCLE • VINOBA NAGARA • SHIVAMOGGA',
    hero_eyebrow_kn: 'ಹುಡ್ಕೋ ಸರ್ಕಲ್ • ವಿನೋಬ ನಗರ • ಶಿವಮೊಗ್ಗ',
    hero_headline_en: 'Cozy Vibes. Signature Momos. Worth The Climb.',
    hero_headline_kn: 'ಪ್ರಕೃತಿ-ಥೀಮ್ ವಾತಾವರಣ. ಸಿಗ್ನೇಚರ್ ಮೊಮೊಸ್. ಕೋಝಿ ವೈಬ್ಸ್.',
    hero_subheadline_en:
      'An aesthetic, nature-themed café with board games, signature gravy momos, creamy white sauce pasta, smoothie bowls & freshly brewed coffee. ₹200–400 per person.',
    hero_subheadline_kn:
      'ಬೋರ್ಡ್ ಗೇಮ್ಸ್, ಸಿಗ್ನೇಚರ್ ಗ್ರೇವಿ ಮೊಮೊಸ್, ವೈಟ್ ಸಾಸ್ ಪಾಸ್ತಾ, ಸ್ಮೂಥಿ ಬೌಲ್ ಮತ್ತು ತಾಜಾ ಕಾಫಿಯೊಂದಿಗೆ ಶಿವಮೊಗ್ಗದ ಅತ್ಯಂತ ಸುಂದರ ಕೆಫೆ. ₹200–400.',
    hero_featured_1_name_en: 'Café Special Gravy Momos',
    hero_featured_1_name_kn: 'ಕೆಫೆ ಸ್ಪೆಷಲ್ ಗ್ರೇವಿ ಮೊಮೊಸ್',
    hero_featured_1_price: '149',
    hero_featured_2_name_en: 'Ice Cream Brownie Sizzler',
    hero_featured_2_name_kn: 'ಐಸ್ ಕ್ರೀಮ್ ಬ್ರೌನಿ ಸಿಜ್ಲರ್',
    hero_featured_2_price: '179',
    address_line1: 'Hudco Circle, 100 Feet Rd, near Kariyappa Building, Adarsh Layout,',
    address_line2: 'Vinoba Nagara, Shivamogga, Karnataka – 577204',
    plus_code: 'WHX3+XM Shivamogga, Karnataka',
    phone_display: '+91 63609 38367',
    phone_tel: '+916360938367',
    whatsapp_number: '916360938367',
    instagram_handle: '@clevercafe.shivamogga',
    order_online_url:
      'https://www.google.com/searchviewer/42?cvd=CLw_EicKJeICIjIgEhkiF9LX29IPEQoNL2cvMTF4bDQ5aHYwchgBOgMI8A0%3D&hl=en-IN&gl=in',
    dine_in_enabled: 'true',
    takeaway_enabled: 'true',
    delivery_enabled: 'true',
    opening_hours_en: 'Open Daily · Closes 10:00 PM',
    opening_hours_kn: 'ಪ್ರತಿದಿನ ತೆರೆದಿರುತ್ತದೆ · ರಾತ್ರಿ 10:00 ರವರೆಗೆ',
  };

  const upsertSetting = db.prepare('INSERT OR IGNORE INTO settings (key, value) VALUES (?, ?)');
  for (const [k, v] of Object.entries(defaultSettings)) {
    upsertSetting.run(k, v);
  }
}

import { MenuItem, MenuCategory } from '../types';
import dalMakhaniSingleImg from '../assets/images/dal_makhani_single_1787414579649.jpg';
import paneerButterSingleImg from '../assets/images/paneer_butter_masala_single_1787414597690.jpg';
import vegBiryaniSingleImg from '../assets/images/veg_biryani_single_1787414618397.jpg';
import patialaLassiSingleImg from '../assets/images/patiala_lassi_single_1787414631900.jpg';
import gulabJamunSingleImg from '../assets/images/gulab_jamun_single_1787414646706.jpg';
import paneerPatiyalaSingleImg from '../assets/images/paneer_patiyala_single_1787414661631.jpg';
import garlicNaanSingleImg from '../assets/images/garlic_naan_single_1787414675347.jpg';

export const MENU_CATEGORIES: MenuCategory[] = [
  'Dal Bahar',
  'Curries',
  'Paneer Curries',
  'Special Curries',
  'Kofta Curries',
  'Roti & Breads',
  'Rice & Biryani',
  'Combos & Thalis',
  'Noodles & Chinese Starters',
  'Salads, Raita & Papad',
  'Beverages & Lassi',
  'Desserts & Sweets',
];

export const MENU_ITEMS: MenuItem[] = [
  // --- DAL BAHAR ---
  {
    id: 'dal-1',
    name: 'Dal Fry',
    category: 'Dal Bahar',
    description: 'Yellow lentils cooked with onions, tomatoes, and ginger-garlic tempering.',
    pricePlaceholder: '₹150',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80',
    prepTime: '10 mins'
  },
  {
    id: 'dal-2',
    name: 'Dal Tadka',
    category: 'Dal Bahar',
    description: 'Yellow arhar lentils cooked to perfection and double tempered with ghee, garlic, and cumin.',
    pricePlaceholder: '₹160',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80',
    isBestseller: true,
    prepTime: '12 mins'
  },
  {
    id: 'dal-3',
    name: 'Dal Makhani',
    category: 'Dal Bahar',
    description: 'Slow-cooked black lentils and red kidney beans with rich butter and fresh cream.',
    pricePlaceholder: '₹170',
    image: dalMakhaniSingleImg,
    isBestseller: true,
    prepTime: '15 mins'
  },
  {
    id: 'dal-4',
    name: 'Dal Butter',
    category: 'Dal Bahar',
    description: 'Smooth tempered yellow dal topped with a generous dollop of pure butter.',
    pricePlaceholder: '₹170',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80',
    prepTime: '10 mins'
  },
  {
    id: 'dal-5',
    name: 'Dhabe Ki Dal',
    category: 'Dal Bahar',
    description: 'Rustic highway dhaba style mixed lentils tempered with whole spices and green chilies.',
    pricePlaceholder: '₹170',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80',
    isSpicy: true,
    prepTime: '12 mins'
  },

  // --- CURRIES ---
  {
    id: 'cur-1',
    name: 'Aloo Gobi Masala',
    category: 'Curries',
    description: 'Tender cauliflower florets and potatoes cooked in spicy onion tomato gravy.',
    pricePlaceholder: '₹200',
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80',
    prepTime: '15 mins'
  },
  {
    id: 'cur-2',
    name: 'Aloo Mutter',
    category: 'Curries',
    description: 'Potatoes and sweet green peas simmered in spiced North Indian curry.',
    pricePlaceholder: '₹200',
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80',
    prepTime: '12 mins'
  },
  {
    id: 'cur-3',
    name: 'Plain Palak',
    category: 'Curries',
    description: 'Healthy pureed spinach curry seasoned with subtle whole spices.',
    pricePlaceholder: '₹200',
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=800&q=80',
    prepTime: '12 mins'
  },
  {
    id: 'cur-4',
    name: 'Capsicum Masala',
    category: 'Curries',
    description: 'Diced green bell peppers sautéed in rich onion tomato gravy.',
    pricePlaceholder: '₹200',
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80',
    prepTime: '15 mins'
  },
  {
    id: 'cur-5',
    name: 'Mix Vegetable Masala',
    category: 'Curries',
    description: 'Garden fresh assorted vegetables tossed in robust dhaba spices.',
    pricePlaceholder: '₹200',
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80',
    isBestseller: true,
    prepTime: '15 mins'
  },
  {
    id: 'cur-6',
    name: 'Punjabi Chana Masala',
    category: 'Curries',
    description: 'Kabuli chickpeas simmered in spicy tea-steeped traditional Punjabi gravy.',
    pricePlaceholder: '₹200',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80',
    isSpicy: true,
    prepTime: '15 mins'
  },
  {
    id: 'cur-7',
    name: 'Veg. Dry',
    category: 'Curries',
    description: 'Pan-fried mixed vegetables seasoned with dry roasted aromatic spices.',
    pricePlaceholder: '₹200',
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80',
    prepTime: '12 mins'
  },
  {
    id: 'cur-8',
    name: 'Dum Aalu',
    category: 'Curries',
    description: 'Baby potatoes cooked in rich yogurt gravy with Kashmiri red chili notes.',
    pricePlaceholder: '₹200',
    image: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&w=800&q=80',
    prepTime: '15 mins'
  },
  {
    id: 'cur-9',
    name: 'Jeera Aloo (Dry)',
    category: 'Curries',
    description: 'Boiled potato cubes tossed with roasted cumin seeds, turmeric, and coriander.',
    pricePlaceholder: '₹200',
    image: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&w=800&q=80',
    prepTime: '10 mins'
  },
  {
    id: 'cur-10',
    name: 'Kadai Vegetable',
    category: 'Curries',
    description: 'Fresh vegetables cooked with coarse kadai masala and bell peppers.',
    pricePlaceholder: '₹210',
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80',
    isSpicy: true,
    prepTime: '15 mins'
  },
  {
    id: 'cur-11',
    name: 'Veg. Navratan',
    category: 'Curries',
    description: 'Royal mild curry with nine ingredients including nuts, fruits, and cottage cheese.',
    pricePlaceholder: '₹210',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80',
    isJain: true,
    prepTime: '15 mins'
  },
  {
    id: 'cur-12',
    name: 'Veg. Kolhapuri / Chatpat',
    category: 'Curries',
    description: 'Fiery Kolhapuri style mixed vegetable curry with spicy chili paste.',
    pricePlaceholder: '₹210',
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80',
    isSpicy: true,
    prepTime: '15 mins'
  },
  {
    id: 'cur-13',
    name: 'Veg. Dopyazza',
    category: 'Curries',
    description: 'Assorted vegetables cooked with double quantity of caramelized and diced onions.',
    pricePlaceholder: '₹210',
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80',
    prepTime: '15 mins'
  },
  {
    id: 'cur-14',
    name: 'Corn Methi',
    category: 'Curries',
    description: 'Sweet corn kernels cooked with fresh fenugreek leaves in gravy.',
    pricePlaceholder: '₹210',
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80',
    prepTime: '15 mins'
  },
  {
    id: 'cur-15',
    name: 'Stuff Tomato Masala',
    category: 'Curries',
    description: 'Whole tomatoes stuffed with paneer and potato mixture in rich masala.',
    pricePlaceholder: '₹240',
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80',
    prepTime: '18 mins'
  },
  {
    id: 'cur-16',
    name: 'Stuff Capsicum Masala',
    category: 'Curries',
    description: 'Bell peppers stuffed with spiced cottage cheese mash, cooked in tomato curry.',
    pricePlaceholder: '₹230',
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80',
    prepTime: '18 mins'
  },
  {
    id: 'cur-17',
    name: 'Corn Masala',
    category: 'Curries',
    description: 'Tender sweet corn cooked in rich North Indian tomato onion gravy.',
    pricePlaceholder: '₹230',
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80',
    prepTime: '15 mins'
  },
  {
    id: 'cur-18',
    name: 'Mushroom Masala',
    category: 'Curries',
    description: 'Button mushrooms simmered in thick onion-tomato gravy with Indian spices.',
    pricePlaceholder: '₹240',
    image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=800&q=80',
    prepTime: '15 mins'
  },
  {
    id: 'cur-19',
    name: 'Kaju Mushroom',
    category: 'Curries',
    description: 'Whole cashews and fresh button mushrooms cooked in cashew cream gravy.',
    pricePlaceholder: '₹240',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80',
    isBestseller: true,
    prepTime: '18 mins'
  },

  // --- PANEER CURRIES ---
  {
    id: 'pnr-1',
    name: 'Striated Paneer',
    category: 'Paneer Curries',
    description: 'Signature layered paneer preparation infused with rich aromatic spices.',
    pricePlaceholder: '₹250',
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&q=80',
    isBestseller: true,
    prepTime: '18 mins'
  },
  {
    id: 'pnr-2',
    name: 'Haryali Paneer',
    category: 'Paneer Curries',
    description: 'Fresh cottage cheese cooked in vibrant spinach, mint, and coriander green sauce.',
    pricePlaceholder: '₹250',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80',
    prepTime: '15 mins'
  },
  {
    id: 'pnr-3',
    name: 'Crispy Golden Paneer',
    category: 'Paneer Curries',
    description: 'Crispy fried cottage cheese tossed in special savory tomato garlic glaze.',
    pricePlaceholder: '₹250',
    image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=800&q=80',
    prepTime: '15 mins'
  },
  {
    id: 'pnr-4',
    name: 'Paneer Malai Tikka',
    category: 'Paneer Curries',
    description: 'Char-grilled cottage cheese in cream, cashew, and white pepper marinade.',
    pricePlaceholder: '₹250',
    image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=800&q=80',
    isBestseller: true,
    prepTime: '18 mins'
  },
  {
    id: 'pnr-5',
    name: 'Paneer Majestic',
    category: 'Paneer Curries',
    description: 'Hyderabadi style fried paneer strip tossed with curd, curry leaves, and green chilies.',
    pricePlaceholder: '₹250',
    image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=800&q=80',
    isSpicy: true,
    prepTime: '15 mins'
  },
  {
    id: 'pnr-6',
    name: 'Paneer Bhurji',
    category: 'Paneer Curries',
    description: 'Scrambled paneer sautéed with onions, tomatoes, ginger, green chilies, and coriander.',
    pricePlaceholder: '₹250',
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&q=80',
    prepTime: '12 mins'
  },
  {
    id: 'pnr-7',
    name: 'Paneer Tikka Tandoori',
    category: 'Paneer Curries',
    description: 'Classic clay oven roasted paneer cubes with spicy hung curd marinade.',
    pricePlaceholder: '₹260',
    image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=800&q=80',
    isBestseller: true,
    prepTime: '20 mins'
  },
  {
    id: 'pnr-8',
    name: 'Palak Paneer',
    category: 'Paneer Curries',
    description: 'Soft cottage cheese cubes in smooth spinach puree seasoned with garlic.',
    pricePlaceholder: '₹240',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80',
    prepTime: '15 mins'
  },
  {
    id: 'pnr-9',
    name: 'Paneer Butter Masala',
    category: 'Paneer Curries',
    description: 'Rich tomato gravy with soft paneer cubes, finished with butter and kasuri methi.',
    pricePlaceholder: '₹240',
    image: paneerButterSingleImg,
    isBestseller: true,
    prepTime: '15 mins'
  },
  {
    id: 'pnr-10',
    name: 'Mutter Paneer',
    category: 'Paneer Curries',
    description: 'Cottage cheese and tender green peas in spicy onion tomato gravy.',
    pricePlaceholder: '₹240',
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&q=80',
    prepTime: '15 mins'
  },
  {
    id: 'pnr-11',
    name: 'Paneer Tikka Masala',
    category: 'Paneer Curries',
    description: 'Charcoal grilled paneer tikka cooked in spicy tikka gravy.',
    pricePlaceholder: '₹240',
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&q=80',
    isSpicy: true,
    prepTime: '18 mins'
  },
  {
    id: 'pnr-12',
    name: 'Shahi Paneer',
    category: 'Paneer Curries',
    description: 'Royal cashew nut and saffron based cream sauce with soft paneer.',
    pricePlaceholder: '₹240',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80',
    isJain: true,
    prepTime: '15 mins'
  },
  {
    id: 'pnr-13',
    name: 'Kadai Paneer',
    category: 'Paneer Curries',
    description: 'Paneer tossed with bell peppers and crushed coriander kadai spices.',
    pricePlaceholder: '₹240',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80',
    isSpicy: true,
    prepTime: '15 mins'
  },
  {
    id: 'pnr-14',
    name: 'Kaju Paneer',
    category: 'Paneer Curries',
    description: 'Delicious pairing of roasted cashews and soft cottage cheese in rich gravy.',
    pricePlaceholder: '₹240',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80',
    isBestseller: true,
    prepTime: '18 mins'
  },

  // --- SPECIAL CURRIES ---
  {
    id: 'spl-1',
    name: 'Paneer Kheema Masala',
    category: 'Special Curries',
    description: 'Minced cottage cheese cooked with spices, tomatoes, and peas in chef special gravy.',
    pricePlaceholder: '₹269',
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&q=80',
    isBestseller: true,
    prepTime: '18 mins'
  },
  {
    id: 'spl-2',
    name: 'Special Paneer Patiyala',
    category: 'Special Curries',
    description: 'Paneer rolls stuffed in papad casing, served over rich Punjabi orange gravy.',
    pricePlaceholder: '₹269',
    image: paneerPatiyalaSingleImg,
    isBestseller: true,
    prepTime: '20 mins'
  },
  {
    id: 'spl-3',
    name: 'Kaju Butter Masala',
    category: 'Special Curries',
    description: 'Whole fried cashews simmered in luscious buttery tomato cream sauce.',
    pricePlaceholder: '₹269',
    image: paneerPatiyalaSingleImg,
    isBestseller: true,
    prepTime: '18 mins'
  },
  {
    id: 'spl-4',
    name: 'Spl. Paneer Lajawab',
    category: 'Special Curries',
    description: 'Delicious house signature paneer prepared with secret spices and butter.',
    pricePlaceholder: '₹269',
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&q=80',
    prepTime: '18 mins'
  },
  {
    id: 'spl-5',
    name: 'Spl. Paneer Chop Masala',
    category: 'Special Curries',
    description: 'Hand-chopped spiced paneer tossed on tawa with spicy tomato gravy.',
    pricePlaceholder: '₹269',
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&q=80',
    isSpicy: true,
    prepTime: '18 mins'
  },
  {
    id: 'spl-6',
    name: 'Spl. Paneer Rogan Josh',
    category: 'Special Curries',
    description: 'Vegetarian adaptation of Kashmiri Rogan Josh with paneer and ratanjot spice infusion.',
    pricePlaceholder: '₹269',
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&q=80',
    isSpicy: true,
    prepTime: '20 mins'
  },

  // --- KOFTA CURRIES ---
  {
    id: 'kft-1',
    name: 'Paneer Kofta',
    category: 'Kofta Curries',
    description: 'Stuffed paneer balls fried crispy and served in rich onion cashew curry.',
    pricePlaceholder: '₹240',
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80',
    prepTime: '18 mins'
  },
  {
    id: 'kft-2',
    name: 'Malai Kofta',
    category: 'Kofta Curries',
    description: 'Melt-in-mouth cottage cheese and potato dumplings in sweet & savory white gravy.',
    pricePlaceholder: '₹240',
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80',
    isBestseller: true,
    prepTime: '18 mins'
  },
  {
    id: 'kft-3',
    name: 'Punjabi Kofta',
    category: 'Kofta Curries',
    description: 'Spicy vegetable dumplings cooked in rich red gravy.',
    pricePlaceholder: '₹240',
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80',
    isSpicy: true,
    prepTime: '18 mins'
  },
  {
    id: 'kft-4',
    name: 'Hara Bhara Kofta',
    category: 'Kofta Curries',
    description: 'Spinach and green pea dumplings in spiced green curry.',
    pricePlaceholder: '₹220',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80',
    prepTime: '15 mins'
  },
  {
    id: 'kft-5',
    name: 'Spl. Nargisi Kofta',
    category: 'Kofta Curries',
    description: 'Double-layered stuffed dumplings served in royal yellow cream gravy.',
    pricePlaceholder: '₹240',
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80',
    prepTime: '20 mins'
  },

  // --- ROTI & BREADS ---
  {
    id: 'brd-1',
    name: 'Tandoori Roti',
    category: 'Roti & Breads',
    description: 'Traditional whole wheat bread baked crisp in clay tandoor.',
    pricePlaceholder: '₹25',
    image: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&w=800&q=80',
    prepTime: '5 mins'
  },
  {
    id: 'brd-2',
    name: 'Butter Roti',
    category: 'Roti & Breads',
    description: 'Clay tandoor baked roti brushed with fresh butter.',
    pricePlaceholder: '₹30',
    image: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&w=800&q=80',
    prepTime: '5 mins'
  },
  {
    id: 'brd-3',
    name: 'Kothimir Roti',
    category: 'Roti & Breads',
    description: 'Whole wheat roti topped with fresh coriander leaves (Butter ₹10 extra).',
    pricePlaceholder: '₹35',
    image: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&w=800&q=80',
    prepTime: '5 mins'
  },
  {
    id: 'brd-4',
    name: 'Plain Naan',
    category: 'Roti & Breads',
    description: 'Soft leavened refined flour bread baked in tandoor.',
    pricePlaceholder: '₹40',
    image: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&w=800&q=80',
    prepTime: '6 mins'
  },
  {
    id: 'brd-5',
    name: 'Butter Naan',
    category: 'Roti & Breads',
    description: 'Soft tandoori naan brushed generously with melted butter.',
    pricePlaceholder: '₹45',
    image: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&w=800&q=80',
    isBestseller: true,
    prepTime: '6 mins'
  },
  {
    id: 'brd-6',
    name: 'Garlic Naan',
    category: 'Roti & Breads',
    description: 'Leavened flatbread topped with minced garlic and coriander.',
    pricePlaceholder: '₹55',
    image: garlicNaanSingleImg,
    isBestseller: true,
    prepTime: '8 mins'
  },
  {
    id: 'brd-7',
    name: 'Cheese Garlic Naan',
    category: 'Roti & Breads',
    description: 'Tandoori naan stuffed with cheese and coated with garlic butter.',
    pricePlaceholder: '₹60',
    image: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&w=800&q=80',
    isBestseller: true,
    prepTime: '8 mins'
  },
  {
    id: 'brd-8',
    name: 'Lachha Paratha',
    category: 'Roti & Breads',
    description: 'Multi-layered flaky tandoori whole wheat bread with butter.',
    pricePlaceholder: '₹100',
    image: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&w=800&q=80',
    prepTime: '10 mins'
  },
  {
    id: 'brd-9',
    name: 'Aalu Paratha',
    category: 'Roti & Breads',
    description: 'Stuffed whole wheat paratha filled with spiced potato mash.',
    pricePlaceholder: '₹100',
    image: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&w=800&q=80',
    isBestseller: true,
    prepTime: '10 mins'
  },
  {
    id: 'brd-10',
    name: 'Paneer Paratha',
    category: 'Roti & Breads',
    description: 'Stuffed paratha with rich seasoned cottage cheese filling.',
    pricePlaceholder: '₹110',
    image: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&w=800&q=80',
    isBestseller: true,
    prepTime: '10 mins'
  },
  {
    id: 'brd-11',
    name: 'Masala Kulcha',
    category: 'Roti & Breads',
    description: 'Soft tandoori bread stuffed with onion, potato, and chatpat spices.',
    pricePlaceholder: '₹80',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80',
    prepTime: '10 mins'
  },

  // --- RICE & BIRYANI ---
  {
    id: 'ric-1',
    name: 'Plain Rice',
    category: 'Rice & Biryani',
    description: 'Steamed fluffy premium long-grain basmati rice.',
    pricePlaceholder: '₹110',
    image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=800&q=80',
    prepTime: '8 mins'
  },
  {
    id: 'ric-2',
    name: 'Jeera Rice',
    category: 'Rice & Biryani',
    description: 'Basmati rice tempered with golden cumin seeds and coriander.',
    pricePlaceholder: '₹150',
    image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=800&q=80',
    isBestseller: true,
    prepTime: '10 mins'
  },
  {
    id: 'ric-3',
    name: 'Veg. Fried Rice',
    category: 'Rice & Biryani',
    description: 'Wok-tossed basmati rice with finely chopped vegetables and soy.',
    pricePlaceholder: '₹150',
    image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=80',
    prepTime: '12 mins'
  },
  {
    id: 'ric-4',
    name: 'Curd Rice',
    category: 'Rice & Biryani',
    description: 'Soothing South Indian style rice mixed with fresh yogurt and mustard tempering.',
    pricePlaceholder: '₹150',
    image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=800&q=80',
    prepTime: '8 mins'
  },
  {
    id: 'ric-5',
    name: 'Veg. Pulav',
    category: 'Rice & Biryani',
    description: 'Aromatic basmati rice cooked with whole spices, peas, and carrots.',
    pricePlaceholder: '₹180',
    image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=80',
    prepTime: '15 mins'
  },
  {
    id: 'ric-6',
    name: 'Dum Biryani Veg.',
    category: 'Rice & Biryani',
    description: 'Authentic Hyderabadi veg dum biryani cooked in slow sealed vessel.',
    pricePlaceholder: '₹220',
    image: vegBiryaniSingleImg,
    isBestseller: true,
    isSpicy: true,
    prepTime: '20 mins'
  },
  {
    id: 'ric-7',
    name: 'Paneer Biryani',
    category: 'Rice & Biryani',
    description: 'Fragrant biryani rice layered with marinated paneer cubes and saffron.',
    pricePlaceholder: '₹240',
    image: vegBiryaniSingleImg,
    isBestseller: true,
    prepTime: '20 mins'
  },
  {
    id: 'ric-8',
    name: 'Kaju Biryani',
    category: 'Rice & Biryani',
    description: 'Royal biryani rice cooked with whole cashews and aromatic herbs.',
    pricePlaceholder: '₹270',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80',
    prepTime: '20 mins'
  },
  {
    id: 'ric-9',
    name: 'Santosh Spl Biryani',
    category: 'Rice & Biryani',
    description: 'Grand house special biryani with paneer, cashews, and rich spices.',
    pricePlaceholder: '₹260',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80',
    isBestseller: true,
    prepTime: '20 mins'
  },

  // --- COMBOS & THALIS ---
  {
    id: 'cmb-1',
    name: 'Veg. Mini Thali (Limited)',
    category: 'Combos & Thalis',
    description: 'Complete meal box: 2 Tandoori Roti, Plain Rice, Dal Fry, 1 Paneer Sabzi & Raita.',
    pricePlaceholder: '₹229',
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80',
    isBestseller: true,
    prepTime: '12 mins'
  },
  {
    id: 'cmb-2',
    name: 'Rice Dal Makhni Combo',
    category: 'Combos & Thalis',
    description: 'Steamed Jeera Rice served with rich slow-cooked Dal Makhni.',
    pricePlaceholder: '₹189',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80',
    prepTime: '10 mins'
  },
  {
    id: 'cmb-3',
    name: 'Chole Rice Combo',
    category: 'Combos & Thalis',
    description: 'Punjabi Chole Masala served over piping hot Basmati Rice.',
    pricePlaceholder: '₹169',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80',
    prepTime: '10 mins'
  },
  {
    id: 'cmb-4',
    name: 'Paneer Makhni Rice Combo',
    category: 'Combos & Thalis',
    description: 'Creamy Paneer Butter Masala served with fragrant Jeera Rice.',
    pricePlaceholder: '₹189',
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&q=80',
    isBestseller: true,
    prepTime: '12 mins'
  },

  // --- NOODLES & CHINESE STARTERS ---
  {
    id: 'chs-1',
    name: 'Veg. Noodles',
    category: 'Noodles & Chinese Starters',
    description: 'Stir-fried noodles tossed with cabbage, capsicum, carrots, and soy.',
    pricePlaceholder: '₹180',
    image: 'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?auto=format&fit=crop&w=800&q=80',
    prepTime: '12 mins'
  },
  {
    id: 'chs-2',
    name: 'Chilly Garlic Noodles',
    category: 'Noodles & Chinese Starters',
    description: 'Spicy wok-fried noodles infused with minced garlic and red chili paste.',
    pricePlaceholder: '₹200',
    image: 'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?auto=format&fit=crop&w=800&q=80',
    isSpicy: true,
    prepTime: '12 mins'
  },
  {
    id: 'chs-3',
    name: 'Chilli Paneer (Dry/Gravy)',
    category: 'Noodles & Chinese Starters',
    description: 'Cottage cheese cubes tossed with soy sauce, green chilies, and bell peppers.',
    pricePlaceholder: '₹329',
    image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=800&q=80',
    isBestseller: true,
    isSpicy: true,
    prepTime: '15 mins'
  },
  {
    id: 'chs-4',
    name: 'Paneer Manchurian',
    category: 'Noodles & Chinese Starters',
    description: 'Crispy paneer balls tossed in garlic cilantro dark soy sauce.',
    pricePlaceholder: '₹329',
    image: 'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?auto=format&fit=crop&w=800&q=80',
    prepTime: '15 mins'
  },
  {
    id: 'chs-5',
    name: 'Gobi 65',
    category: 'Noodles & Chinese Starters',
    description: 'Crispy cauliflower florets tossed with curry leaves, chilies, and South spices.',
    pricePlaceholder: '₹299',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80',
    isSpicy: true,
    prepTime: '15 mins'
  },
  {
    id: 'chs-6',
    name: 'Veg Manchurian',
    category: 'Noodles & Chinese Starters',
    description: 'Deep-fried vegetable balls served in spicy ginger-garlic sauce.',
    pricePlaceholder: '₹299',
    image: 'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?auto=format&fit=crop&w=800&q=80',
    isBestseller: true,
    prepTime: '15 mins'
  },

  // --- SALADS, RAITA & PAPAD ---
  {
    id: 'sld-1',
    name: 'Green Salad',
    category: 'Salads, Raita & Papad',
    description: 'Fresh sliced cucumbers, tomatoes, onions, carrots, and green chilies.',
    pricePlaceholder: '₹90',
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80',
    prepTime: '5 mins'
  },
  {
    id: 'sld-2',
    name: 'Mixed Raita',
    category: 'Salads, Raita & Papad',
    description: 'Chilled yogurt mixed with diced cucumber, tomato, onion, and roasted cumin.',
    pricePlaceholder: '₹80',
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80',
    prepTime: '5 mins'
  },
  {
    id: 'sld-3',
    name: 'Boondi Raita',
    category: 'Salads, Raita & Papad',
    description: 'Crispy gram flour boondi soaked in spiced seasoned curd.',
    pricePlaceholder: '₹80',
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80',
    prepTime: '5 mins'
  },
  {
    id: 'sld-4',
    name: 'Masala Papad',
    category: 'Salads, Raita & Papad',
    description: 'Crispy roasted papad topped with spicy onion, tomato, coriander mix, and chat masala.',
    pricePlaceholder: '₹50',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80',
    prepTime: '5 mins'
  },

  // --- BEVERAGES & LASSI ---
  {
    id: 'bvg-1',
    name: 'Patiala Lassi',
    category: 'Beverages & Lassi',
    description: 'Huge glass of traditional churned sweet lassi topped with thick malai.',
    pricePlaceholder: '₹150',
    image: patialaLassiSingleImg,
    isBestseller: true,
    prepTime: '5 mins'
  },
  {
    id: 'bvg-2',
    name: 'Sweet Lassi',
    category: 'Beverages & Lassi',
    description: 'Thick, creamy sweet yogurt beverage served chilled.',
    pricePlaceholder: '₹80',
    image: 'https://images.unsplash.com/photo-1571006682880-999321703d15?auto=format&fit=crop&w=800&q=80',
    prepTime: '5 mins'
  },
  {
    id: 'bvg-3',
    name: 'Dry Fruit Lassi',
    category: 'Beverages & Lassi',
    description: 'Lassi blended with rich cashew nuts, almonds, raisins, and pistachio slivers.',
    pricePlaceholder: '₹120',
    image: 'https://images.unsplash.com/photo-1571006682880-999321703d15?auto=format&fit=crop&w=800&q=80',
    isBestseller: true,
    prepTime: '5 mins'
  },
  {
    id: 'bvg-4',
    name: 'Butter Milk / Masala Chaas',
    category: 'Beverages & Lassi',
    description: 'Light churned buttermilk with roasted cumin, mint, and rock salt.',
    pricePlaceholder: '₹50',
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80',
    prepTime: '3 mins'
  },
  {
    id: 'bvg-5',
    name: 'Fresh Lime Soda (Sweet/Salt/Mix)',
    category: 'Beverages & Lassi',
    description: 'Refreshing sparkling soda with fresh squeezed lemon juice and mint.',
    pricePlaceholder: '₹60',
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80',
    prepTime: '5 mins'
  },
  {
    id: 'bvg-6',
    name: 'Blue Lagoon Mocktail',
    category: 'Beverages & Lassi',
    description: 'Chilled curaçao blue mocktail with citrus soda and crushed ice.',
    pricePlaceholder: '₹120',
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80',
    prepTime: '5 mins'
  },

  // --- DESSERTS & SWEETS ---
  {
    id: 'dst-1',
    name: 'Pure Ghee Gulab Jamun (2 pcs)',
    category: 'Desserts & Sweets',
    description: 'Hot khoya gulab jamun fried in pure desi ghee, soaked in cardamom syrup.',
    pricePlaceholder: '₹99',
    image: gulabJamunSingleImg,
    isBestseller: true,
    prepTime: '5 mins'
  },
  {
    id: 'dst-2',
    name: 'Mix Dry Fruit Ice Cream',
    category: 'Desserts & Sweets',
    description: 'Rich royal ice cream loaded with crushed almonds, cashews, and pistachios.',
    pricePlaceholder: '₹120',
    image: 'https://images.unsplash.com/photo-1571006682880-999321703d15?auto=format&fit=crop&w=800&q=80',
    prepTime: '3 mins'
  },
  {
    id: 'dst-3',
    name: 'Belgium Dark Chocolate Ice Cream',
    category: 'Desserts & Sweets',
    description: 'Indulgent scoop of rich Belgian dark chocolate ice cream.',
    pricePlaceholder: '₹99',
    image: 'https://images.unsplash.com/photo-1571006682880-999321703d15?auto=format&fit=crop&w=800&q=80',
    prepTime: '3 mins'
  },
  {
    id: 'dst-4',
    name: 'Special Pure Ghee Sweets Counter Box',
    category: 'Desserts & Sweets',
    description: 'Assorted pure ghee mithai including Kaju Katli, Laddu & Rasgulla from our live sweets counter.',
    pricePlaceholder: '₹250',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80',
    isBestseller: true,
    prepTime: '5 mins'
  }
];

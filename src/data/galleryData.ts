import { GalleryItem } from '../types';
import exteriorImg from '../assets/images/restaurant_exterior_1787413484627.jpg';
import interiorImg from '../assets/images/dining_hall_interior_1787413501021.jpg';
import sweetsCounterImg from '../assets/images/sweets_display_counter_1787413516107.jpg';
import dalMakhaniSingleImg from '../assets/images/dal_makhani_single_1787414579649.jpg';
import paneerPatiyalaSingleImg from '../assets/images/paneer_patiyala_single_1787414661631.jpg';
import vegBiryaniSingleImg from '../assets/images/veg_biryani_single_1787414618397.jpg';
import patialaLassiSingleImg from '../assets/images/patiala_lassi_single_1787414631900.jpg';
import gulabJamunSingleImg from '../assets/images/gulab_jamun_single_1787414646706.jpg';

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Grand Amrit Dhaba NH 65 Facade',
    category: 'Restaurant',
    description: 'Our modern multi-story restaurant located on NH 65 Patancheru-Muthangi corridor with spacious parking.',
    image: exteriorImg
  },
  {
    id: 'gal-2',
    title: 'AC Family Dining Room',
    category: 'Ambience',
    description: 'Comfortable air-conditioned dining space with plush yellow seating, dark wood tables, and ambient track lighting.',
    image: interiorImg
  },
  {
    id: 'gal-3',
    title: 'Pure Ghee Sweets & Mithai Showcase',
    category: 'Special dishes',
    description: 'Our illuminated self-service counter displaying freshly made pure desi ghee sweets, Kaju Katli, Gulab Jamun, and Namkeen.',
    image: sweetsCounterImg
  },
  {
    id: 'gal-4',
    title: 'Slow-Cooked Punjabi Dal Makhani',
    category: 'Food',
    description: 'Rich black lentils cooked with butter and cream, served in a traditional copper handi.',
    image: dalMakhaniSingleImg
  },
  {
    id: 'gal-5',
    title: 'Special Paneer Patiyala',
    category: 'Food',
    description: 'Special Paneer Patiyala stuffed rolls served in rich orange gravy in an elegant dish.',
    image: paneerPatiyalaSingleImg
  },
  {
    id: 'gal-6',
    title: 'Hyderabadi Veg Dum Biryani Handi',
    category: 'Special dishes',
    description: 'Aromatic basmati rice layered with garden vegetables, paneer cubes, and saffron, slow dum-cooked in a single clay handi.',
    image: vegBiryaniSingleImg
  },
  {
    id: 'gal-7',
    title: 'Spacious & Clean Seating Hall',
    category: 'Ambience',
    description: 'Generous table spacing ensuring total comfort for large family gatherings, tour groups, and travelers.',
    image: interiorImg
  },
  {
    id: 'gal-8',
    title: 'Authentic Patiala Sweet Lassi',
    category: 'Food',
    description: 'Creamy, thick sweet lassi served chilled in a single tall glass garnished with pistachio and fresh malai.',
    image: patialaLassiSingleImg
  },
  {
    id: 'gal-9',
    title: 'Pure Ghee Hot Gulab Jamun',
    category: 'Food',
    description: 'Hot khoya gulab jamuns fried in pure desi ghee soaked in fragrant cardamom syrup in a traditional bowl.',
    image: gulabJamunSingleImg
  }
];


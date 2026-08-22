export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  pricePlaceholder: string;
  image: string;
  isSpicy?: boolean;
  isJain?: boolean;
  isBestseller?: boolean;
  prepTime?: string;
}

export type MenuCategory =
  | 'Dal Bahar'
  | 'Curries'
  | 'Paneer Curries'
  | 'Special Curries'
  | 'Kofta Curries'
  | 'Roti & Breads'
  | 'Rice & Biryani'
  | 'Combos & Thalis'
  | 'Noodles & Chinese Starters'
  | 'Salads, Raita & Papad'
  | 'Beverages & Lassi'
  | 'Desserts & Sweets';

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Food' | 'Restaurant' | 'Ambience' | 'Special dishes';
  image: string;
  description?: string;
}

export interface FeatureCard {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface OrderItem {
  menuItem: MenuItem;
  quantity: number;
}

export interface TableReservation {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  specialRequest?: string;
}

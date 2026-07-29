export type Language = 'en' | 'ar' | 'ur';

export interface MenuItem {
  id: string;
  nameEn: string;
  nameAr: string;
  nameUr: string;
  category: 'afghan' | 'mandi' | 'bbq' | 'beverages' | 'desserts' | 'starters';
  descriptionEn: string;
  descriptionAr: string;
  descriptionUr: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  image: string;
  isBestseller?: boolean;
  isChefSpecial?: boolean;
  isSpicy?: boolean;
  calories?: number;
  prepTime?: string;
  tags: string[];
}

export interface Offer {
  id: string;
  titleEn: string;
  titleAr: string;
  titleUr: string;
  descriptionEn: string;
  descriptionAr: string;
  descriptionUr: string;
  price: number;
  originalPrice: number;
  image: string;
  endsAtHours: number; // For countdown calculation
  badgeEn: string;
  badgeAr: string;
  badgeUr: string;
  dishId?: string;
}

export interface GalleryItem {
  id: string;
  titleEn: string;
  titleAr: string;
  titleUr: string;
  category: 'interior' | 'food' | 'bbq' | 'tea' | 'desserts';
  image: string;
  captionEn?: string;
  captionAr?: string;
  captionUr?: string;
}

export interface Review {
  id: string;
  author: string;
  avatar: string;
  rating: number;
  date: string;
  commentEn: string;
  commentAr: string;
  commentUr: string;
  source: 'Google' | 'TripAdvisor';
}

export interface ReservationData {
  name: string;
  phone: string;
  email: string;
  guests: number;
  date: string;
  time: string;
  seatingArea: 'main-royal-hall' | 'private-family-majlis' | 'vip-terrace';
  specialRequest?: string;
}

export interface CartItem {
  dish: MenuItem;
  quantity: number;
}

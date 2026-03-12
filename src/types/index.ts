// src/types/index.ts

export interface MenuCategory {
  id: string;
  name: string;
  name_jp?: string;
  slug: string;
  description?: string;
  icon?: string;
  sort_order: number;
  is_active: boolean;
  created_at: string;
}

export interface MenuItem {
  id: string;
  category_id?: string;
  category?: MenuCategory;
  name: string;
  name_jp?: string;
  description?: string;
  price_jpy: number;
  image_url?: string;
  is_best_seller: boolean;
  is_halal: boolean;
  is_spicy: boolean;
  is_available: boolean;
  calories?: number;
  allergens?: string[];
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface PromoBanner {
  id: string;
  title: string;
  subtitle?: string;
  image_url: string;
  button_text?: string;
  button_link?: string;
  is_active: boolean;
  sort_order: number;
  start_date?: string;
  end_date?: string;
  created_at: string;
}

export interface GalleryImage {
  id: string;
  title?: string;
  image_url: string;
  category: string;
  is_featured: boolean;
  sort_order: number;
  created_at: string;
}

export interface Testimonial {
  id: string;
  customer_name: string;
  customer_avatar?: string;
  review: string;
  rating: number;
  source: string;
  is_featured: boolean;
  is_approved: boolean;
  created_at: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
  is_read: boolean;
  replied_at?: string;
  created_at: string;
}

export interface Reservation {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guest_count: number;
  special_requests?: string;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface SiteSetting {
  id: string;
  key: string;
  value?: string;
  type: string;
  setting_group: string;
  label?: string;
  updated_at: string;
}

export interface PageContent {
  id: string;
  page: string;
  section: string;
  content: Record<string, unknown>;
  updated_at: string;
}

// Form types
export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
}

export interface ReservationFormData {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guest_count: number;
  special_requests?: string;
}

// Admin dashboard stats
export interface DashboardStats {
  totalReservations: number;
  pendingReservations: number;
  totalMessages: number;
  unreadMessages: number;
  totalMenuItems: number;
  todayVisitors: number;
  weeklyVisitors: number;
}
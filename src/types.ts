export type EventCategory = 
  | 'All'
  | 'Wedding'
  | 'Barat'
  | 'Walima'
  | 'Mehndi'
  | 'Nikah'
  | 'Engagement'
  | 'Corporate'
  | 'Qawwali & Gala';

export type DecorCategory = 
  | 'All'
  | 'Stage'
  | 'Entrance'
  | 'Floral Tunnel'
  | 'Tables & Seating'
  | 'Ambient Lighting'
  | 'Traditional Royal'
  | 'Modern Luxury';

export type InquiryStatus = 'New' | 'Contacted' | 'Confirmed' | 'Cancelled';

export interface EventItem {
  id: string;
  title: string;
  category: EventCategory;
  date: string;
  guestCount: number;
  hallName: string;
  description: string;
  coverImage: string;
  galleryImages: string[];
  videoUrl?: string;
  featured: boolean;
  published: boolean;
  decorThemeUsed?: string;
  menuPackageUsed?: string;
  createdAt: string;
}

export interface DecorationItem {
  id: string;
  name: string;
  category: DecorCategory;
  description: string;
  images: string[];
  price: number;
  packageName?: string;
  active: boolean;
  featured: boolean;
  features: string[];
  createdAt: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: string;
  description: string;
  image?: string;
  price?: number;
  dietary?: 'Non-Veg' | 'Veg' | 'Mughlai Specialty' | 'Sweet';
  isPopular?: boolean;
}

export interface MenuPackage {
  id: string;
  name: string;
  tagline: string;
  pricePerPerson: number;
  minGuests: number;
  description: string;
  image: string;
  isPopular: boolean;
  active: boolean;
  categories: {
    name: string;
    items: MenuItem[];
  }[];
  createdAt: string;
}

export interface ExtraAddon {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'Entry' | 'Ambiance' | 'Hospitality' | 'Media';
}

export interface Inquiry {
  id: string;
  refNumber: string;
  clientName: string;
  clientPhone: string;
  clientEmail?: string;
  eventType: string;
  eventDate: string;
  timeSlot: 'Lunch (12:00 PM - 4:00 PM)' | 'Dinner (7:30 PM - 11:30 PM)';
  guestCount: number;
  hallName: string;
  decorationId?: string;
  decorationName?: string;
  menuId?: string;
  menuName?: string;
  customMenuDishes?: string[];
  selectedAddons?: string[];
  estimatedTotal: number;
  additionalNotes?: string;
  status: InquiryStatus;
  adminNotes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Testimonial {
  id: string;
  clientName: string;
  eventTitle: string;
  rating: number;
  comment: string;
  date: string;
  avatarUrl?: string;
  published: boolean;
}

export interface SiteSettings {
  venueName: string;
  tagline: string;
  whatsappNumber: string;
  contactPhone: string;
  contactEmail: string;
  address: string;
  city: string;
  googleMapsUrl: string;
  halls: {
    id: string;
    name: string;
    capacity: string;
    minGuests: number;
    maxGuests: number;
    baseRent: number;
    image: string;
    features: string[];
  }[];
  currencySymbol: string;
  currencyCode: string;
  taxRatePercentage: number;
  serviceChargePercentage: number;
  instagramUrl: string;
  facebookUrl: string;
  tiktokUrl: string;
  aboutText: string;
  whyChooseUs: {
    title: string;
    description: string;
    icon: string;
  }[];
  cloudinaryCloudName?: string;
  cloudinaryApiKey?: string;
  cloudinaryUploadPreset?: string;
}

export interface MediaItem {
  id: string;
  title: string;
  url: string;
  type: 'image' | 'video';
  category: string;
  thumbnailUrl?: string;
  uploadedAt: string;
}

export interface AdminUser {
  id: string;
  email: string;
  name: string;
  role: 'SuperAdmin' | 'EventCoordinator';
}

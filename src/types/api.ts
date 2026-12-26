export type Locale = 'en' | 'fr' | 'tr';

export interface SiteSettings {
  business_name: string;
  domain: string;
  sy_ride_url: string;
  google_play_url: string;
  app_store_url: string;
  whatsapp_primary: string;
  whatsapp_secondary: string;
  contact_email: string;
  location: string;
  instagram_url: string;
  instagram_turkish_handle: string;
  instagram_turkish_url: string;
  facebook_url: string;
  youtube_url: string;
  google_business_url: string;
  tripadvisor_url: string;
  announcement_en: string;
  announcement_fr: string;
  announcement_tr: string;
  hero_headline_en: string;
  hero_subtitle_en: string;
  luggage_pricing_note: string;
}

export type TourCategory =
  | 'mahe-island'
  | 'cruise'
  | 'private'
  | 'turkish'
  | 'airport'
  | 'luggage';

export interface Tour {
  id: number;
  slug: string;
  category: TourCategory;
  title_en: string;
  title_fr: string;
  title_tr: string;
  description_en: string;
  description_fr: string;
  description_tr: string;
  duration: string;
  price_eur: number | null;
  price_label: string;
  highlights: string[];
  image_url: string;
  booking_url: string;
  is_featured: boolean;
  is_active: boolean;
  sort_order: number;
}

export interface Destination {
  id: number;
  slug: string;
  name: string;
  island: string;
  is_outside_mahe: boolean;
  description_en: string;
  description_fr: string;
  description_tr: string;
  recommended_tour_slug: string;
  image_url: string;
  sort_order: number;
}

export interface Review {
  id: number;
  author_name: string;
  origin_country: string;
  source: 'google' | 'tripadvisor' | 'direct';
  rating: number;
  comment: string;
  service_used: string;
  status: 'pending' | 'published' | 'hidden';
  visited_on: string;
  created_at: string;
}

export type LuggageTransferType =
  | 'Airport to Hotel'
  | 'Hotel to Airport'
  | 'Hotel to Hotel'
  | 'Hotel to Villa or Guesthouse'
  | 'Ferry Terminal Transfers'
  | 'Customised Luggage Transfers';

export interface LuggageEnquiry {
  id: number;
  reference_code: string;
  customer_name: string;
  email: string;
  phone: string;
  transfer_type: LuggageTransferType | string;
  collection_location: string;
  delivery_location: string;
  collection_at: string;
  delivery_at: string;
  suitcase_count: number;
  luggage_details: string;
  special_instructions: string;
  additional_contact: string;
  quoted_price_eur: number | null;
  status: 'new' | 'quoted' | 'confirmed' | 'completed' | 'cancelled';
  created_at: string;
}

export interface ContactEnquiry {
  id: number;
  reference_code: string;
  name: string;
  email: string;
  phone: string;
  service_required: string;
  travel_date: string;
  message: string;
  status: 'new' | 'replied' | 'closed';
  created_at: string;
}

export interface InstagramPost {
  id: number;
  caption_tr: string;
  caption_en: string;
  media_type: 'photo' | 'reel';
  image_url: string;
  permalink: string;
  sort_order: number;
}

export interface BootstrapPayload {
  settings: SiteSettings;
  tours: Tour[];
  destinations: Destination[];
  reviews: Review[];
  instagram_posts: InstagramPost[];
}

export interface AdminDashboardPayload {
  counts: {
    tours: number;
    luggage_new: number;
    contact_new: number;
    reviews_pending: number;
  };
  tours: Tour[];
  luggage_enquiries: LuggageEnquiry[];
  contact_enquiries: ContactEnquiry[];
  reviews: Review[];
  instagram_posts: InstagramPost[];
  settings: SiteSettings;
}

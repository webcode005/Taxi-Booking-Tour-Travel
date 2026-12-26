import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { api } from '../services/api';
import { TRANSLATIONS, type Translations } from '../data/translations';
import type {
  Destination,
  InstagramPost,
  Locale,
  Review,
  SiteSettings,
  Tour,
} from '../types/api';

interface SyRideModalState {
  open: boolean;
  service: string;
  date?: string;
  passengers?: number;
}

interface AppContextValue {
  locale: Locale;
  setLocale: (loc: Locale) => void;
  t: Translations;
  settings: SiteSettings;
  tours: Tour[];
  destinations: Destination[];
  reviews: Review[];
  instagramPosts: InstagramPost[];
  loading: boolean;
  refreshData: () => Promise<void>;
  adminToken: string | null;
  setAdminToken: (token: string | null) => void;
  syRideModal: SyRideModalState;
  openBooking: (service: string, date?: string, passengers?: number) => void;
  closeBooking: () => void;
}

const DEFAULT_SETTINGS: SiteSettings = {
  business_name: 'SY Taxi Touring',
  domain: 'www.SYtaxitours.sc',
  sy_ride_url: 'https://www.sytaxitours.sc/sy-ride',
  google_play_url: '',
  app_store_url: '',
  whatsapp_primary: '+2482586620',
  whatsapp_secondary: '+2482535694',
  contact_email: 'info@SYtaxitours.sc',
  location: 'Mahé, SY',
  instagram_url: 'https://www.instagram.com/sytaxitours/',
  instagram_turkish_handle: '@sytaxitours.tr',
  instagram_turkish_url: 'https://www.instagram.com/sytaxitours.tr/',
  facebook_url: 'https://www.facebook.com/sytaxitours/',
  youtube_url: '',
  google_business_url: 'https://www.google.com/maps/search/SY+Taxi+Touring+Mahe+Seychelles',
  tripadvisor_url: 'https://www.tripadvisor.com/Search?q=SY+Taxi+Touring+Seychelles',
  announcement_en: '',
  announcement_fr: '',
  announcement_tr: '',
  hero_headline_en: 'Explore SY with a Local.',
  hero_subtitle_en: 'Airport Transfers · Private Island Tours · Cruise Excursions · Luggage Transfer',
  luggage_pricing_note:
    'Final pricing is confirmed in advance based on suitcase count, dimensions, and pickup-to-delivery distance.',
};

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [locale, setLocaleState] = useState<Locale>('en');
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SETTINGS);
  const [tours, setTours] = useState<Tour[]>([]);
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [instagramPosts, setInstagramPosts] = useState<InstagramPost[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  // Kept strictly in React memory (never persisted to localStorage)
  const [adminToken, setAdminToken] = useState<string | null>(null);
  const [syRideModal, setSyRideModal] = useState<SyRideModalState>({
    open: false,
    service: 'Island Tours',
    passengers: 2,
  });

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    document.documentElement.lang = next;
  }, []);

  const refreshData = useCallback(async () => {
    try {
      const payload = await api.bootstrap();
      setSettings({ ...DEFAULT_SETTINGS, ...payload.settings });
      setTours(payload.tours || []);
      setDestinations(payload.destinations || []);
      setReviews(payload.reviews || []);
      setInstagramPosts(payload.instagram_posts || []);
    } catch {
      // Keep default settings visible if API is momentarily unavailable
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshData();
  }, [refreshData]);

  const openBooking = useCallback(
    (service: string, date?: string, passengers?: number) => {
      setSyRideModal({ open: true, service, date, passengers });
      void api.recordBookingIntent({
        service_type: service,
        preferred_date: date,
        passengers: passengers || 2,
        source_page: window.location.pathname,
      });
    },
    []
  );

  const closeBooking = useCallback(() => {
    setSyRideModal((prev) => ({ ...prev, open: false }));
  }, []);

  return (
    <AppContext.Provider
      value={{
        locale,
        setLocale,
        t: TRANSLATIONS[locale],
        settings,
        tours,
        destinations,
        reviews,
        instagramPosts,
        loading,
        refreshData,
        adminToken,
        setAdminToken,
        syRideModal,
        openBooking,
        closeBooking,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}

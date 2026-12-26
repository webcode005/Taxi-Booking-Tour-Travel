import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';
import express, { type NextFunction, type Request, type Response } from 'express';
import { createServer as createViteServer } from 'vite';
import type {
  ContactEnquiry,
  Destination,
  InstagramPost,
  LuggageEnquiry,
  Review,
  SiteSettings,
  Tour,
} from './src/types/api';

dotenv.config();

const PORT = Number(process.env.PORT || 3000);
const DATA_DIR = path.resolve(process.cwd(), 'data');
const STORE_PATH = path.join(DATA_DIR, 'store.json');

const HERO_IMG = '/src/assets/images/hero_mahe_coast_1798262501209.jpg';
const AIRPORT_IMG = '/src/assets/images/airport_transfer_1798262502570.jpg';
const MAHE_TOUR_IMG = '/src/assets/images/mahe_island_tour_1798262502330.jpg';
const CRUISE_IMG = '/src/assets/images/cruise_excursion_1798262502283.jpg';
const BEAU_VALLON_IMG = '/src/assets/images/beau_vallon_beach_1798262502145.jpg';
const LUGGAGE_IMG = '/src/assets/images/luggage_transfer_1798262504124.jpg';

interface AdminCredential {
  name: string;
  email: string;
  salt: string;
  passwordHash: string;
}

interface BookingIntent {
  id: number;
  service_type: string;
  preferred_date: string;
  passengers: number;
  source_page: string;
  created_at: string;
}

interface StoreState {
  admin: AdminCredential | null;
  settings: SiteSettings;
  tours: Tour[];
  destinations: Destination[];
  reviews: Review[];
  luggage_enquiries: LuggageEnquiry[];
  contact_enquiries: ContactEnquiry[];
  instagram_posts: InstagramPost[];
  booking_intents: BookingIntent[];
  nextId: number;
}

function defaultStore(): StoreState {
  return {
    admin: null,
    settings: {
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
    },
    tours: [
      {
        id: 1,
        slug: 'half-day-mahe-discovery',
        category: 'mahe-island',
        title_en: 'Half-Day Mahé Discovery',
        title_fr: 'Découverte de Mahé (Demi-journée)',
        title_tr: 'Yarım Gün Mahé Keşif Turu',
        description_en:
          'A curated private drive covering Victoria, Mission Lodge mountain viewpoint, SY Tea Factory slopes, and Beau Vallon Bay with unhurried photo stops.',
        description_fr:
          'Un circuit privé incluant Victoria, le point de vue de Mission Lodge, la plantation de thé et la baie de Beau Vallon à votre rythme.',
        description_tr:
          'Victoria, Mission Lodge seyir noktası, çay fabrikası ve Beau Vallon Körfezi duraklarını kapsayan esnek özel ada turu.',
        duration: '4 Hours',
        price_eur: null,
        price_label: 'Quote via SY Ride',
        highlights: ['Victoria Clocktower & Market', 'Mission Lodge Lookout', 'SY Tea Factory Viewpoint', 'Beau Vallon Beach'],
        image_url: MAHE_TOUR_IMG,
        booking_url: '',
        is_featured: true,
        is_active: true,
        sort_order: 1,
      },
      {
        id: 2,
        slug: 'full-day-mahe-island-tour',
        category: 'mahe-island',
        title_en: 'Full-Day Mahé Island Tour',
        title_fr: 'Tour complet de Mahé (Journée)',
        title_tr: 'Tam Gün Mahé Adası Turu',
        description_en:
          'Explore both north and south coasts with a local driver-guide, visiting granite coves, Port Launay, Takamaka, Anse Royale, and Sauzier Waterfall (subject to access).',
        description_fr:
          'Découvrez le nord et le sud de Mahé avec un chauffeur-guide local : Port Launay, Takamaka, Anse Royale et la cascade de Sauzier (selon accès).',
        description_tr:
          'Yerel şoför rehber eşliğinde Port Launay, Takamaka, Anse Royale ve Sauzier Şelalesi (erişime bağlı) dahil tüm adayı keşfedin.',
        duration: '7–8 Hours',
        price_eur: null,
        price_label: 'Quote via SY Ride',
        highlights: ['Beau Vallon & Port Launay', 'Mission Lodge', 'Takamaka Coast', 'Anse Royale Lagoon', 'Sauzier Waterfall'],
        image_url: BEAU_VALLON_IMG,
        booking_url: '',
        is_featured: true,
        is_active: true,
        sort_order: 2,
      },
      {
        id: 3,
        slug: 'private-customised-tour',
        category: 'private',
        title_en: 'Private Customised Island Experience',
        title_fr: 'Excursion privée sur mesure',
        title_tr: 'Kişiye Özel Ada Deneyimi',
        description_en:
          'Tailor-made journeys for couples, families, individuals, and small groups. Pick your beaches, Creole lunch stops, and scenic viewpoints freely.',
        description_fr:
          'Itinéraires conçus sur mesure pour couples, familles et petits groupes. Choisissez vos plages et arrêts photo librement.',
        description_tr:
          'Çiftler, aileler ve küçük gruplar için plajları, yerel durakları ve fotoğraf noktalarını sizin belirlediğiniz özel rota.',
        duration: 'Flexible (4–8 hrs)',
        price_eur: null,
        price_label: 'Tailored Quote',
        highlights: ['Flexible Departure Time', 'Dedicated Air-Conditioned Vehicle', 'Local Insider Stops', 'Couples & Families'],
        image_url: HERO_IMG,
        booking_url: '',
        is_featured: true,
        is_active: true,
        sort_order: 3,
      },
      {
        id: 4,
        slug: 'cruise-port-shore-excursion',
        category: 'cruise',
        title_en: 'Cruise Port Private Shore Excursion',
        title_fr: 'Excursion privée pour croisiéristes',
        title_tr: 'Kruvaziyer Limanı Özel Kıyı Turu',
        description_en:
          'Direct Port Victoria pickup and flexible sightseeing with guaranteed agreed return times well ahead of your cruise ship departure.',
        description_fr:
          'Prise en charge directe au port de Victoria et retour garanti bien avant le départ de votre navire.',
        description_tr:
          'Port Victoria limanından doğrudan alış ve gemi kalkış saatinden önce güvenli zamanlanmış dönüş garantisi.',
        duration: '4–6 Hours',
        price_eur: null,
        price_label: 'Port Pickup Quote',
        highlights: ['Port Victoria Pickup & Drop-off', 'Agreed Return Time Buffer', 'Victoria & Coastal Stops'],
        image_url: CRUISE_IMG,
        booking_url: '',
        is_featured: true,
        is_active: true,
        sort_order: 4,
      },
      {
        id: 5,
        slug: 'turkish-guided-mahe-tour',
        category: 'turkish',
        title_en: 'Turkish-Language Mahé Tour',
        title_fr: 'Visite de Mahé en turc',
        title_tr: 'Türkçe Rehberli Mahé Adası Turu',
        description_en:
          'Discover Mahé Island comfortably with a Turkish-speaking local tour guide covering iconic beaches, mountain lookouts, and cultural stops.',
        description_fr:
          'Découvrez Mahé avec un guide parlant turc à travers les plages et panoramas emblématiques.',
        description_tr:
          'Türkçe konuşan rehber eşliğinde Mahé Adası’nın muhteşem plajlarını, doğal güzelliklerini ve tarihi yerlerini konforla keşfedin.',
        duration: 'Half or Full Day',
        price_eur: null,
        price_label: 'WhatsApp / SY Ride',
        highlights: ['Türkçe Konuşan Rehber', 'Özel Klimalı Araç', 'Esnek Fotoğraf Molaları', 'Otel veya Liman Alışı'],
        image_url: HERO_IMG,
        booking_url: '',
        is_featured: true,
        is_active: true,
        sort_order: 5,
      },
      {
        id: 6,
        slug: 'photography-scenic-tour',
        category: 'private',
        title_en: 'Photography & Scenic Viewpoints Tour',
        title_fr: 'Tour photo et points de vue panoramiques',
        title_tr: 'Fotoğraf ve Manzara Noktaları Turu',
        description_en:
          'Timed for warm tropical light across Mahé’s granite headlands, winding mountain passes, turquoise bays, and coastal overlooks.',
        description_fr:
          'Un parcours pensé pour la lumière tropicale à travers les plages granitiques et panoramas de Mahé.',
        description_tr:
          'Gün ışığının en güzel olduğu saatlerde granit kayalıklar, dağ geçitleri ve turkuaz koylarda özel fotoğraf rotası.',
        duration: '5 Hours',
        price_eur: null,
        price_label: 'Quote via SY Ride',
        highlights: ['Golden Hour Routing', 'Granite Coast Stops', 'Unhurried Pacing'],
        image_url: MAHE_TOUR_IMG,
        booking_url: '',
        is_featured: false,
        is_active: true,
        sort_order: 6,
      },
    ],
    destinations: [
      {
        id: 101,
        slug: 'beau-vallon',
        name: 'Beau Vallon',
        island: 'Mahé',
        is_outside_mahe: false,
        description_en:
          'Mahé’s sweeping turquoise bay framed by calm swimming waters, pale coral sand, and lush granite hills.',
        description_fr:
          'La célèbre baie turquoise de Mahé aux eaux calmes, bordée de sable fin et de collines verdoyantes.',
        description_tr:
          'Sakin turkuaz suları, palmiyeli kumsalı ve dağ manzarasıyla Mahé’nin en ünlü plajı.',
        recommended_tour_slug: 'half-day-mahe-discovery',
        image_url: BEAU_VALLON_IMG,
        sort_order: 1,
      },
      {
        id: 102,
        slug: 'victoria',
        name: 'Victoria',
        island: 'Mahé',
        is_outside_mahe: false,
        description_en:
          'The lively island capital featuring the historic clocktower, spice market, and coastal Creole heritage.',
        description_fr:
          'La capitale animée avec sa tour de l’horloge historique, son marché local et ses rues créoles.',
        description_tr:
          'Tarihi saat kulesi, yerel pazarı ve Creole kültürüyle ülkenin canlı başkenti.',
        recommended_tour_slug: 'half-day-mahe-discovery',
        image_url: CRUISE_IMG,
        sort_order: 2,
      },
      {
        id: 103,
        slug: 'mission-lodge',
        name: 'Mission Lodge',
        island: 'Mahé',
        is_outside_mahe: false,
        description_en:
          'Elevated mountain sanctuary overlooking emerald forest canopy and distant sunlit coastal lagoons.',
        description_fr:
          'Belvédère historique en montagne offrant une vue panoramique sur la forêt tropicale et la côte.',
        description_tr:
          'Tropikal ormanların ve güney sahilinin panoramik manzarasına hakim tarihi dağ seyir noktası.',
        recommended_tour_slug: 'full-day-mahe-island-tour',
        image_url: MAHE_TOUR_IMG,
        sort_order: 3,
      },
      {
        id: 104,
        slug: 'takamaka',
        name: 'Takamaka',
        island: 'Mahé',
        is_outside_mahe: false,
        description_en:
          'Wild southern coastline lined with sculpted granite boulders, palm groves, and quiet golden coves.',
        description_fr:
          'Côte sud sauvage parsemée de rochers de granit, palmeraies et criques paisibles.',
        description_tr:
          'Granit kayalıkları ve sakin koylarıyla öne çıkan güney sahili bölgesi.',
        recommended_tour_slug: 'full-day-mahe-island-tour',
        image_url: HERO_IMG,
        sort_order: 4,
      },
      {
        id: 105,
        slug: 'anse-royale',
        name: 'Anse Royale',
        island: 'Mahé',
        is_outside_mahe: false,
        description_en:
          'Reef-sheltered east coast lagoon prized for crystal shallow swimming waters and relaxed village charm.',
        description_fr:
          'Lagon protégé par le récif sur la côte est, apprécié pour ses eaux translucides.',
        description_tr:
          'Mercan resifleriyle korunan berrak suları ve yerel dokusuyla doğu kıyısının incisi.',
        recommended_tour_slug: 'full-day-mahe-island-tour',
        image_url: LUGGAGE_IMG,
        sort_order: 5,
      },
      {
        id: 106,
        slug: 'anse-lazio',
        name: 'Anse Lazio',
        island: 'Praslin',
        is_outside_mahe: true,
        description_en:
          'World-famous granite-framed beach on Praslin Island — clearly outside Mahé, reachable by ferry or short flight.',
        description_fr:
          'Plage emblématique sur l’île de Praslin — hors de Mahé, accessible en ferry ou vol intérieur.',
        description_tr:
          'Praslin Adası’nda yer alan (Mahé dışında — feribot veya iç hat uçuşu ile ulaşılabilir) dünyaca ünlü plaj.',
        recommended_tour_slug: 'private-customised-tour',
        image_url: AIRPORT_IMG,
        sort_order: 6,
      },
    ],
    // Strictly zero fabricated customer reviews (per Project Proposal Section 8, Page 15).
    reviews: [],
    luggage_enquiries: [],
    contact_enquiries: [],
    instagram_posts: [
      {
        id: 201,
        caption_tr: 'Mahé kıyılarında gün batımı ve özel ada turu rotamız',
        caption_en: 'Golden hour coastal drives across Mahé Island',
        media_type: 'reel',
        image_url: HERO_IMG,
        permalink: 'https://www.instagram.com/sytaxitours.tr/',
        sort_order: 1,
      },
      {
        id: 202,
        caption_tr: 'Beau Vallon turkuaz sularında unutulmaz bir gün',
        caption_en: 'Turquoise morning views at Beau Vallon Beach',
        media_type: 'photo',
        image_url: BEAU_VALLON_IMG,
        permalink: 'https://www.instagram.com/sytaxitours.tr/',
        sort_order: 2,
      },
      {
        id: 203,
        caption_tr: 'Mission Lodge tepesinden tüm adaya panoramik bakış',
        caption_en: 'Panoramic island overlook from Mission Lodge',
        media_type: 'reel',
        image_url: MAHE_TOUR_IMG,
        permalink: 'https://www.instagram.com/sytaxitours.tr/',
        sort_order: 3,
      },
      {
        id: 204,
        caption_tr: 'Port Victoria limanından gemi yolcularımıza özel karşılama',
        caption_en: 'Private shore excursions directly from Port Victoria',
        media_type: 'photo',
        image_url: CRUISE_IMG,
        permalink: 'https://www.instagram.com/sytaxitours.tr/',
        sort_order: 4,
      },
    ],
    booking_intents: [],
    nextId: 500,
  };
}

function loadStore(): StoreState {
  try {
    if (fs.existsSync(STORE_PATH)) {
      const parsed = JSON.parse(fs.readFileSync(STORE_PATH, 'utf-8')) as Partial<StoreState>;
      const fallback = defaultStore();
      return {
        ...fallback,
        ...parsed,
        settings: { ...fallback.settings, ...(parsed.settings || {}) },
        tours: Array.isArray(parsed.tours) ? parsed.tours : fallback.tours,
        destinations: Array.isArray(parsed.destinations) ? parsed.destinations : fallback.destinations,
        reviews: Array.isArray(parsed.reviews) ? parsed.reviews : [],
        luggage_enquiries: Array.isArray(parsed.luggage_enquiries) ? parsed.luggage_enquiries : [],
        contact_enquiries: Array.isArray(parsed.contact_enquiries) ? parsed.contact_enquiries : [],
        instagram_posts: Array.isArray(parsed.instagram_posts) ? parsed.instagram_posts : fallback.instagram_posts,
        booking_intents: Array.isArray(parsed.booking_intents) ? parsed.booking_intents : [],
        nextId: typeof parsed.nextId === 'number' ? parsed.nextId : 500,
      };
    }
  } catch {
    // Fall back to clean defaults if store file is malformed
  }
  const initial = defaultStore();
  saveStore(initial);
  return initial;
}

function saveStore(state: StoreState): void {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(STORE_PATH, JSON.stringify(state, null, 2), 'utf-8');
}

const store = loadStore();

// Active Bearer tokens stored strictly in server memory (never exposed in client localStorage)
const activeTokens = new Map<string, { email: string; name: string; expiresAt: number }>();

function hashPassword(password: string, salt?: string): { salt: string; hash: string } {
  const actualSalt = salt || crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, actualSalt, 64).toString('hex');
  return { salt: actualSalt, hash };
}

function verifyPassword(password: string, salt: string, expectedHash: string): boolean {
  const derived = crypto.scryptSync(password, salt, 64);
  const expectedBuf = Buffer.from(expectedHash, 'hex');
  if (derived.length !== expectedBuf.length) return false;
  return crypto.timingSafeEqual(derived, expectedBuf);
}

function issueToken(email: string, name: string): string {
  const token = crypto.randomBytes(32).toString('hex');
  activeTokens.set(token, { email, name, expiresAt: Date.now() + 1000 * 60 * 60 * 8 });
  return token;
}

function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  const header = req.headers.authorization || '';
  if (!header.startsWith('Bearer ')) {
    res.status(401).json({ message: 'Authentication required.' });
    return;
  }
  const token = header.slice(7).trim();
  const session = activeTokens.get(token);
  if (!session || session.expiresAt < Date.now()) {
    activeTokens.delete(token);
    res.status(401).json({ message: 'Session expired. Please sign in again.' });
    return;
  }
  next();
}

function isSafeString(val: unknown, maxLen = 500): val is string {
  return typeof val === 'string' && val.trim().length > 0 && val.trim().length <= maxLen;
}

function isEmail(val: unknown): val is string {
  return typeof val === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val.trim());
}

function makeRef(prefix: string): string {
  const rand = crypto.randomBytes(2).toString('hex').toUpperCase();
  return `${prefix}-${new Date().getFullYear()}-${rand}`;
}

function sanitizeImageUrl(url: unknown, fallback = HERO_IMG): string {
  if (typeof url !== 'string') return fallback;
  const trimmed = url.trim();
  if (!trimmed) return fallback;
  if (trimmed.startsWith('/src/assets/')) return trimmed;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') return trimmed;
    return fallback;
  } catch {
    return fallback;
  }
}

async function startServer(): Promise<void> {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  // Scoped CORS for cross-origin preview or external React dev servers
  const configuredOrigins = (process.env.ALLOWED_ORIGINS || 'http://localhost:3000')
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean);

  app.use('/api', (req, res, next) => {
    const origin = req.headers.origin;
    if (origin && configuredOrigins.includes(origin)) {
      res.setHeader('Access-Control-Allow-Origin', origin);
      res.setHeader('Vary', 'Origin');
    }
    res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,PATCH,DELETE,OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type,Authorization');
    if (req.method === 'OPTIONS') {
      res.sendStatus(204);
      return;
    }
    next();
  });

  // ---- PUBLIC API v1 (mirrors Laravel 13 backend contract) ----
  app.get('/api/v1/bootstrap', (_req, res) => {
    res.json({
      settings: store.settings,
      tours: store.tours.filter((t) => t.is_active).sort((a, b) => a.sort_order - b.sort_order),
      destinations: store.destinations.sort((a, b) => a.sort_order - b.sort_order),
      reviews: store.reviews.filter((r) => r.status === 'published'),
      instagram_posts: store.instagram_posts.sort((a, b) => a.sort_order - b.sort_order),
    });
  });

  app.get('/api/v1/settings', (_req, res) => {
    res.json(store.settings);
  });

  app.get('/api/v1/tours', (req, res) => {
    const category = typeof req.query.category === 'string' ? req.query.category : 'all';
    const data = store.tours
      .filter((t) => t.is_active && (category === 'all' || t.category === category))
      .sort((a, b) => a.sort_order - b.sort_order);
    res.json({ data });
  });

  app.get('/api/v1/tours/:slug', (req, res) => {
    const found = store.tours.find((t) => t.slug === req.params.slug && t.is_active);
    if (!found) {
      res.status(404).json({ message: 'Tour not found.' });
      return;
    }
    res.json({ data: found });
  });

  app.get('/api/v1/destinations', (_req, res) => {
    res.json({ data: store.destinations.sort((a, b) => a.sort_order - b.sort_order) });
  });

  app.get('/api/v1/reviews', (_req, res) => {
    res.json({ data: store.reviews.filter((r) => r.status === 'published') });
  });

  app.get('/api/v1/instagram-posts', (_req, res) => {
    res.json({ data: store.instagram_posts.sort((a, b) => a.sort_order - b.sort_order) });
  });

  app.post('/api/v1/luggage-enquiries', (req, res) => {
    const b = req.body || {};
    if (
      !isSafeString(b.customer_name, 120) ||
      !isEmail(b.email) ||
      !isSafeString(b.phone, 40) ||
      !isSafeString(b.collection_location, 200) ||
      !isSafeString(b.delivery_location, 200) ||
      !isSafeString(b.collection_at, 60) ||
      !isSafeString(b.delivery_at, 60) ||
      !isSafeString(b.luggage_details, 300)
    ) {
      res.status(422).json({ message: 'Please complete all required luggage transfer fields.' });
      return;
    }
    const suitcaseCount = Number(b.suitcase_count);
    if (!Number.isInteger(suitcaseCount) || suitcaseCount < 1 || suitcaseCount > 50) {
      res.status(422).json({ message: 'Suitcase count must be between 1 and 50.' });
      return;
    }
    if (new Date(b.delivery_at).getTime() < new Date(b.collection_at).getTime()) {
      res.status(422).json({ message: 'Delivery time must be after collection time.' });
      return;
    }
    const enquiry: LuggageEnquiry = {
      id: store.nextId++,
      reference_code: makeRef('SYL'),
      customer_name: b.customer_name.trim(),
      email: b.email.trim(),
      phone: b.phone.trim(),
      transfer_type: typeof b.transfer_type === 'string' ? b.transfer_type.slice(0, 80) : 'Airport to Hotel',
      collection_location: b.collection_location.trim(),
      delivery_location: b.delivery_location.trim(),
      collection_at: b.collection_at.trim(),
      delivery_at: b.delivery_at.trim(),
      suitcase_count: suitcaseCount,
      luggage_details: b.luggage_details.trim(),
      special_instructions: typeof b.special_instructions === 'string' ? b.special_instructions.trim().slice(0, 1000) : '',
      additional_contact: typeof b.additional_contact === 'string' ? b.additional_contact.trim().slice(0, 160) : '',
      quoted_price_eur: null,
      status: 'new',
      created_at: new Date().toISOString(),
    };
    store.luggage_enquiries.unshift(enquiry);
    saveStore(store);
    res.status(201).json({
      message: 'Luggage transfer enquiry received. Our team will confirm pricing before collection.',
      data: enquiry,
    });
  });

  app.post('/api/v1/contact-enquiries', (req, res) => {
    const b = req.body || {};
    if (
      !isSafeString(b.name, 120) ||
      !isEmail(b.email) ||
      !isSafeString(b.phone, 40) ||
      !isSafeString(b.service_required, 100) ||
      !isSafeString(b.message, 2000)
    ) {
      res.status(422).json({ message: 'Please fill out all required contact fields.' });
      return;
    }
    const enquiry: ContactEnquiry = {
      id: store.nextId++,
      reference_code: makeRef('SYC'),
      name: b.name.trim(),
      email: b.email.trim(),
      phone: b.phone.trim(),
      service_required: b.service_required.trim(),
      travel_date: typeof b.travel_date === 'string' ? b.travel_date.trim().slice(0, 32) : '',
      message: b.message.trim(),
      status: 'new',
      created_at: new Date().toISOString(),
    };
    store.contact_enquiries.unshift(enquiry);
    saveStore(store);
    res.status(201).json({
      message: 'Enquiry received. We will reply via email or WhatsApp shortly.',
      data: enquiry,
    });
  });

  app.post('/api/v1/reviews', (req, res) => {
    const b = req.body || {};
    const rating = Number(b.rating);
    if (!isSafeString(b.author_name, 100) || !isSafeString(b.comment, 1500) || rating < 1 || rating > 5) {
      res.status(422).json({ message: 'Please provide your name, rating (1–5), and review text.' });
      return;
    }
    const review: Review = {
      id: store.nextId++,
      author_name: b.author_name.trim(),
      origin_country: typeof b.origin_country === 'string' ? b.origin_country.trim().slice(0, 80) : '',
      source: b.source === 'google' || b.source === 'tripadvisor' ? b.source : 'direct',
      rating: Math.round(rating),
      comment: b.comment.trim(),
      service_used: typeof b.service_used === 'string' ? b.service_used.trim().slice(0, 100) : '',
      status: 'pending',
      visited_on: typeof b.visited_on === 'string' ? b.visited_on.trim().slice(0, 20) : new Date().toISOString().slice(0, 10),
      created_at: new Date().toISOString(),
    };
    store.reviews.unshift(review);
    saveStore(store);
    res.status(201).json({
      message: 'Thank you for your genuine feedback. It will appear after owner verification.',
      data: review,
    });
  });

  app.post('/api/v1/booking-intents', (req, res) => {
    const b = req.body || {};
    store.booking_intents.unshift({
      id: store.nextId++,
      service_type: typeof b.service_type === 'string' ? b.service_type.slice(0, 80) : 'general',
      preferred_date: typeof b.preferred_date === 'string' ? b.preferred_date.slice(0, 32) : '',
      passengers: Math.max(1, Math.min(25, Number(b.passengers) || 2)),
      source_page: typeof b.source_page === 'string' ? b.source_page.slice(0, 120) : '/',
      created_at: new Date().toISOString(),
    });
    if (store.booking_intents.length > 200) store.booking_intents.length = 200;
    saveStore(store);
    res.status(201).json({ status: 'recorded' });
  });

  // ---- OWNER ADMIN AUTH & OPERATIONS ----
  app.get('/api/v1/admin/status', (_req, res) => {
    const envPasscode = (process.env.ADMIN_PASSCODE || '').trim();
    res.json({
      setup_required: !envPasscode && store.admin === null,
      uses_env_passcode: Boolean(envPasscode),
    });
  });

  app.post('/api/v1/admin/setup', (req, res) => {
    const envPasscode = (process.env.ADMIN_PASSCODE || '').trim();
    if (envPasscode || store.admin !== null) {
      res.status(409).json({ message: 'Admin account is already configured.' });
      return;
    }
    const { name, email, password } = req.body || {};
    if (!isSafeString(name, 100) || !isEmail(email) || typeof password !== 'string' || password.length < 8) {
      res.status(422).json({ message: 'Name, valid email, and password (8+ characters) are required.' });
      return;
    }
    const { salt, hash } = hashPassword(password);
    store.admin = { name: name.trim(), email: email.trim().toLowerCase(), salt, passwordHash: hash };
    saveStore(store);
    const token = issueToken(store.admin.email, store.admin.name);
    res.status(201).json({ token, user: { name: store.admin.name, email: store.admin.email } });
  });

  app.post('/api/v1/admin/login', (req, res) => {
    const { email, password } = req.body || {};
    if (typeof password !== 'string' || !password) {
      res.status(401).json({ message: 'Invalid credentials.' });
      return;
    }
    const envPasscode = (process.env.ADMIN_PASSCODE || '').trim();
    if (envPasscode) {
      const a = Buffer.from(password);
      const b = Buffer.from(envPasscode);
      if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
        res.status(401).json({ message: 'Invalid admin passcode.' });
        return;
      }
      const token = issueToken('owner@sytaxitours.sc', 'Business Owner');
      res.json({ token, user: { name: 'Business Owner', email: 'owner@sytaxitours.sc' } });
      return;
    }
    if (!store.admin || typeof email !== 'string') {
      res.status(401).json({ message: 'Invalid credentials.' });
      return;
    }
    if (
      email.trim().toLowerCase() !== store.admin.email ||
      !verifyPassword(password, store.admin.salt, store.admin.passwordHash)
    ) {
      res.status(401).json({ message: 'Invalid email or password.' });
      return;
    }
    const token = issueToken(store.admin.email, store.admin.name);
    res.json({ token, user: { name: store.admin.name, email: store.admin.email } });
  });

  app.post('/api/v1/admin/logout', (req, res) => {
    const header = req.headers.authorization || '';
    if (header.startsWith('Bearer ')) {
      activeTokens.delete(header.slice(7).trim());
    }
    res.json({ message: 'Signed out.' });
  });

  app.get('/api/v1/admin/dashboard', requireAdmin, (_req, res) => {
    res.json({
      counts: {
        tours: store.tours.length,
        luggage_new: store.luggage_enquiries.filter((e) => e.status === 'new').length,
        contact_new: store.contact_enquiries.filter((e) => e.status === 'new').length,
        reviews_pending: store.reviews.filter((r) => r.status === 'pending').length,
      },
      tours: store.tours,
      luggage_enquiries: store.luggage_enquiries,
      contact_enquiries: store.contact_enquiries,
      reviews: store.reviews,
      instagram_posts: store.instagram_posts,
      settings: store.settings,
    });
  });

  app.post('/api/v1/admin/tours', requireAdmin, (req, res) => {
    const b = req.body || {};
    if (!isSafeString(b.title_en, 160) || !isSafeString(b.description_en, 2000) || !isSafeString(b.duration, 80)) {
      res.status(422).json({ message: 'Title, description, and duration are required.' });
      return;
    }
    const slugBase = b.title_en.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const tour: Tour = {
      id: store.nextId++,
      slug: `${slugBase}-${crypto.randomBytes(2).toString('hex')}`,
      category: typeof b.category === 'string' ? (b.category as Tour['category']) : 'mahe-island',
      title_en: b.title_en.trim(),
      title_fr: typeof b.title_fr === 'string' && b.title_fr.trim() ? b.title_fr.trim() : b.title_en.trim(),
      title_tr: typeof b.title_tr === 'string' && b.title_tr.trim() ? b.title_tr.trim() : b.title_en.trim(),
      description_en: b.description_en.trim(),
      description_fr:
        typeof b.description_fr === 'string' && b.description_fr.trim() ? b.description_fr.trim() : b.description_en.trim(),
      description_tr:
        typeof b.description_tr === 'string' && b.description_tr.trim() ? b.description_tr.trim() : b.description_en.trim(),
      duration: b.duration.trim(),
      price_eur: b.price_eur !== '' && b.price_eur !== null && Number.isFinite(Number(b.price_eur)) ? Number(b.price_eur) : null,
      price_label: typeof b.price_label === 'string' && b.price_label.trim() ? b.price_label.trim() : 'Quote via SY Ride',
      highlights: Array.isArray(b.highlights)
        ? b.highlights.filter((h: unknown) => typeof h === 'string' && h.trim()).slice(0, 8)
        : [],
      image_url: sanitizeImageUrl(b.image_url, MAHE_TOUR_IMG),
      booking_url: typeof b.booking_url === 'string' ? sanitizeImageUrl(b.booking_url, '') : '',
      is_featured: Boolean(b.is_featured),
      is_active: true,
      sort_order: store.tours.length + 1,
    };
    store.tours.push(tour);
    saveStore(store);
    res.status(201).json({ data: tour });
  });

  app.delete('/api/v1/admin/tours/:id', requireAdmin, (req, res) => {
    const id = Number(req.params.id);
    store.tours = store.tours.filter((t) => t.id !== id);
    saveStore(store);
    res.json({ message: 'Tour removed.' });
  });

  app.patch('/api/v1/admin/luggage-enquiries/:id', requireAdmin, (req, res) => {
    const id = Number(req.params.id);
    const target = store.luggage_enquiries.find((e) => e.id === id);
    if (!target) {
      res.status(404).json({ message: 'Enquiry not found.' });
      return;
    }
    const allowedStatuses = ['new', 'quoted', 'confirmed', 'completed', 'cancelled'];
    if (allowedStatuses.includes(req.body?.status)) {
      target.status = req.body.status;
    }
    if (req.body?.quoted_price_eur !== undefined && Number.isFinite(Number(req.body.quoted_price_eur))) {
      target.quoted_price_eur = Number(req.body.quoted_price_eur);
    }
    saveStore(store);
    res.json({ data: target });
  });

  app.patch('/api/v1/admin/contact-enquiries/:id', requireAdmin, (req, res) => {
    const id = Number(req.params.id);
    const target = store.contact_enquiries.find((e) => e.id === id);
    if (!target) {
      res.status(404).json({ message: 'Enquiry not found.' });
      return;
    }
    if (['new', 'replied', 'closed'].includes(req.body?.status)) {
      target.status = req.body.status;
    }
    saveStore(store);
    res.json({ data: target });
  });

  app.post('/api/v1/admin/reviews', requireAdmin, (req, res) => {
    const b = req.body || {};
    if (!isSafeString(b.author_name, 100) || !isSafeString(b.comment, 1500)) {
      res.status(422).json({ message: 'Author name and review comment are required.' });
      return;
    }
    const review: Review = {
      id: store.nextId++,
      author_name: b.author_name.trim(),
      origin_country: typeof b.origin_country === 'string' ? b.origin_country.trim() : '',
      source: ['google', 'tripadvisor', 'direct'].includes(b.source) ? b.source : 'google',
      rating: Math.max(1, Math.min(5, Math.round(Number(b.rating) || 5))),
      comment: b.comment.trim(),
      service_used: typeof b.service_used === 'string' ? b.service_used.trim() : '',
      status: ['pending', 'published', 'hidden'].includes(b.status) ? b.status : 'published',
      visited_on: new Date().toISOString().slice(0, 10),
      created_at: new Date().toISOString(),
    };
    store.reviews.unshift(review);
    saveStore(store);
    res.status(201).json({ data: review });
  });

  app.patch('/api/v1/admin/reviews/:id', requireAdmin, (req, res) => {
    const id = Number(req.params.id);
    const target = store.reviews.find((r) => r.id === id);
    if (!target) {
      res.status(404).json({ message: 'Review not found.' });
      return;
    }
    if (['pending', 'published', 'hidden'].includes(req.body?.status)) {
      target.status = req.body.status;
    }
    saveStore(store);
    res.json({ data: target });
  });

  app.put('/api/v1/admin/settings', requireAdmin, (req, res) => {
    const allowed: (keyof SiteSettings)[] = [
      'sy_ride_url',
      'google_play_url',
      'app_store_url',
      'whatsapp_primary',
      'whatsapp_secondary',
      'contact_email',
      'instagram_url',
      'instagram_turkish_handle',
      'instagram_turkish_url',
      'facebook_url',
      'youtube_url',
      'google_business_url',
      'tripadvisor_url',
      'announcement_en',
      'announcement_fr',
      'announcement_tr',
      'hero_headline_en',
      'hero_subtitle_en',
      'luggage_pricing_note',
    ];
    for (const key of allowed) {
      if (typeof req.body?.[key] === 'string') {
        store.settings[key] = req.body[key].trim().slice(0, 500);
      }
    }
    saveStore(store);
    res.json({ settings: store.settings });
  });

  app.post('/api/v1/admin/instagram-posts', requireAdmin, (req, res) => {
    const b = req.body || {};
    if (!isSafeString(b.caption_tr, 280) || !isSafeString(b.permalink, 500)) {
      res.status(422).json({ message: 'Turkish caption and valid Instagram link are required.' });
      return;
    }
    const post: InstagramPost = {
      id: store.nextId++,
      caption_tr: b.caption_tr.trim(),
      caption_en: typeof b.caption_en === 'string' ? b.caption_en.trim() : b.caption_tr.trim(),
      media_type: b.media_type === 'reel' ? 'reel' : 'photo',
      image_url: sanitizeImageUrl(b.image_url, BEAU_VALLON_IMG),
      permalink: sanitizeImageUrl(b.permalink, store.settings.instagram_turkish_url),
      sort_order: store.instagram_posts.length + 1,
    };
    store.instagram_posts.push(post);
    saveStore(store);
    res.status(201).json({ data: post });
  });

  app.delete('/api/v1/admin/instagram-posts/:id', requireAdmin, (req, res) => {
    const id = Number(req.params.id);
    store.instagram_posts = store.instagram_posts.filter((p) => p.id !== id);
    saveStore(store);
    res.json({ message: 'Removed.' });
  });

  // Mount Vite in dev or static build in production
  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SY Taxi Touring server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});

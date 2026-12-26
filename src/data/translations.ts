import type { Locale } from '../types/api';

export interface Translations {
  nav: {
    services: string;
    airport: string;
    tours: string;
    cruise: string;
    turkish: string;
    luggage: string;
    about: string;
    reviews: string;
    contact: string;
    bookNow: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subline: string;
    description: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  quickBook: {
    serviceLabel: string;
    dateLabel: string;
    guestsLabel: string;
    submit: string;
    services: {
      airport: string;
      island: string;
      cruise: string;
      private: string;
      luggage: string;
    };
  };
  syRideBanner: {
    eyebrow: string;
    headline: string;
    description: string;
    cta: string;
    playStore: string;
    appStore: string;
  };
  services: {
    sectionTitle: string;
    sectionSub: string;
    learnMore: string;
    cards: Array<{
      id: string;
      path: string;
      title: string;
      description: string;
    }>;
  };
  why: {
    title: string;
    subtitle: string;
    points: Array<{ title: string; detail: string }>;
  };
  destinations: {
    title: string;
    subtitle: string;
    outsideMahe: string;
    viewTour: string;
  };
  reviewsBanner: {
    title: string;
    subtitle: string;
    ctaGoogle: string;
    ctaTripadvisor: string;
    allReviews: string;
  };
  finalCta: {
    title: string;
    subtitle: string;
    button: string;
    powered: string;
  };
  footer: {
    tagline: string;
    explore: string;
    connect: string;
    privacy: string;
    terms: string;
    admin: string;
    whatsappDefaultMsg: string;
    whatsappLuggageMsg: string;
  };
}

export const TRANSLATIONS: Record<Locale, Translations> = {
  en: {
    nav: {
      services: 'Services',
      airport: 'Airport Transfers',
      tours: 'Island Tours',
      cruise: 'Cruise Excursions',
      turkish: 'Turkish Tours',
      luggage: 'Luggage Transfer',
      about: 'About Us',
      reviews: 'Reviews',
      contact: 'Contact',
      bookNow: 'Book Now',
    },
    hero: {
      eyebrow: 'Local drivers · Private journeys · Island memories',
      headline: 'Explore SY with a Local.',
      subline: 'Airport Transfers · Private Island Tours · Cruise Excursions · Luggage Transfer',
      description:
        'From the moment you arrive in SY to discovering the island’s most beautiful beaches and hidden attractions, enjoy comfortable transportation and personalised service with SY Taxi Touring.',
      ctaPrimary: 'Book Your Ride with SY Ride',
      ctaSecondary: 'Discover Our Tours',
    },
    quickBook: {
      serviceLabel: 'Service',
      dateLabel: 'Travel date',
      guestsLabel: 'Passengers',
      submit: 'Book Now',
      services: {
        airport: 'Airport Transfers',
        island: 'Island Tours',
        cruise: 'Cruise Excursions',
        private: 'Private Tours',
        luggage: 'Luggage Transfer',
      },
    },
    syRideBanner: {
      eyebrow: 'Official Online Booking Platform',
      headline: 'Your Ride. Your Island. Your Way.',
      description:
        'Book your SY journey conveniently through our online booking platform, SY Ride — seamless scheduling for airport pickups, island tours, and private rides.',
      cta: 'Launch SY Ride',
      playStore: 'Google Play',
      appStore: 'App Store',
    },
    services: {
      sectionTitle: 'Six Ways to Travel Mahé',
      sectionSub: 'Private, reliable local transport tailored for arriving visitors, families, couples, and cruise guests.',
      learnMore: 'Learn More',
      cards: [
        {
          id: 'airport',
          path: '/airport-transfers',
          title: 'Airport Transfers',
          description: 'Reliable transportation between SY International Airport, hotels, guesthouses, villas, and other destinations.',
        },
        {
          id: 'mahe',
          path: '/mahe-island-tours',
          title: 'Mahé Island Tours',
          description: 'Discover the beauty of Mahé Island through private sightseeing tours, beautiful beaches, scenic viewpoints, and local attractions.',
        },
        {
          id: 'cruise',
          path: '/cruise-excursions',
          title: 'Cruise Excursions',
          description: 'Enjoy personalised shore excursions with agreed port return times during your cruise ship visit.',
        },
        {
          id: 'private',
          path: '/mahe-island-tours?category=private',
          title: 'Private Experiences',
          description: 'Tailor-made journeys for couples, families, individuals, and small groups moving at your own pace.',
        },
        {
          id: 'turkish',
          path: '/turkish-tours',
          title: 'Turkish Language Tours',
          description: 'Discover Mahé Island comfortably with a dedicated Turkish-speaking local tour experience.',
        },
        {
          id: 'luggage',
          path: '/luggage-transfer',
          title: 'Luggage Transfer',
          description: 'Travel light while we collect and deliver your luggage between the airport, hotels, villas, and ferry terminals.',
        },
      ],
    },
    why: {
      title: 'Why Choose SY Taxi Touring?',
      subtitle: 'Trusted local hospitality paired with straightforward direct booking.',
      points: [
        {
          title: 'Local Knowledge & Expertise',
          detail: 'Born-and-raised Mahé drivers sharing authentic coastal routes, timing tips, and quiet viewpoints.',
        },
        {
          title: 'Safe & Reliable Transportation',
          detail: 'Clean, air-conditioned vehicles maintained for mountain passes and coastal island roads.',
        },
        {
          title: 'Flexible & Customised Tours',
          detail: 'No rigid bus schedules — pause for photos, beaches, or Creole dining whenever you wish.',
        },
        {
          title: 'Transparent Guest Reputation',
          detail: 'Direct links to our real Google Business Profile and TripAdvisor listings with zero fabricated ratings.',
        },
        {
          title: 'Authentic SY Experience',
          detail: 'Personal warmth from airport welcome to final drop-off, booking directly with no middlemen.',
        },
      ],
    },
    destinations: {
      title: 'Popular Places to Visit',
      subtitle: 'Signature Mahé stops included on our private sightseeing routes, plus Praslin note.',
      outsideMahe: 'Outside Mahé (Praslin Island)',
      viewTour: 'Explore Tour',
    },
    reviewsBanner: {
      title: 'Verified Guest Experiences',
      subtitle: 'We never fabricate reviews or ratings. Explore authentic traveller feedback directly on Google and TripAdvisor.',
      ctaGoogle: 'Google Reviews',
      ctaTripadvisor: 'TripAdvisor',
      allReviews: 'View Reviews Page',
    },
    finalCta: {
      title: 'Ready to Explore SY?',
      subtitle: 'Book your taxi, airport transfer, or private island tour directly with SY Taxi Touring.',
      button: 'Book Now',
      powered: 'Powered by SY Ride',
    },
    footer: {
      tagline: 'Your Island. Your Journey. Our Priority.',
      explore: 'Explore',
      connect: 'Direct Contact',
      privacy: 'Privacy Policy',
      terms: 'Terms & Conditions',
      admin: 'Owner Admin',
      whatsappDefaultMsg: 'Hello SY Taxi Touring. I would like information about your transportation and tour services in SY.',
      whatsappLuggageMsg: 'Hello SY Taxi Touring. I would like to arrange a luggage collection and transfer service in SY.',
    },
  },
  fr: {
    nav: {
      services: 'Services',
      airport: 'Transferts Aéroport',
      tours: 'Tours de l’Île',
      cruise: 'Excursions Croisière',
      turkish: 'Tours en Turc',
      luggage: 'Transfert Bagages',
      about: 'À Propos',
      reviews: 'Avis',
      contact: 'Contact',
      bookNow: 'Réserver',
    },
    hero: {
      eyebrow: 'Chauffeurs locaux · Trajets privés · Souvenirs d’île',
      headline: 'Explorez SY avec un Local.',
      subline: 'Transferts Aéroport · Tours Privés · Excursions Croisière · Transfert Bagages',
      description:
        'Dès votre arrivée jusqu’à la découverte des plus belles plages et panoramas cachés, profitez d’un transport confortable et personnalisé avec SY Taxi Touring.',
      ctaPrimary: 'Réserver avec SY Ride',
      ctaSecondary: 'Découvrir nos Tours',
    },
    quickBook: {
      serviceLabel: 'Service',
      dateLabel: 'Date du trajet',
      guestsLabel: 'Passagers',
      submit: 'Réserver',
      services: {
        airport: 'Transferts Aéroport',
        island: 'Tours de l’Île',
        cruise: 'Excursions Croisière',
        private: 'Tours Privés',
        luggage: 'Transfert Bagages',
      },
    },
    syRideBanner: {
      eyebrow: 'Plateforme officielle de réservation',
      headline: 'Votre Trajet. Votre Île. Votre Rythme.',
      description:
        'Réservez vos déplacements facilement via notre plateforme en ligne SY Ride pour les transferts aéroport et excursions privées.',
      cta: 'Ouvrir SY Ride',
      playStore: 'Google Play',
      appStore: 'App Store',
    },
    services: {
      sectionTitle: 'Six façons de découvrir Mahé',
      sectionSub: 'Un transport privé et fiable adapté aux couples, familles, voyageurs d’affaires et croisiéristes.',
      learnMore: 'En savoir plus',
      cards: [
        {
          id: 'airport',
          path: '/airport-transfers',
          title: 'Transferts Aéroport',
          description: 'Trajets fiables entre l’aéroport international, les hôtels, maisons d’hôtes et villas.',
        },
        {
          id: 'mahe',
          path: '/mahe-island-tours',
          title: 'Tours de l’île de Mahé',
          description: 'Visites privées des plages emblématiques, points de vue panoramiques et attractions locales.',
        },
        {
          id: 'cruise',
          path: '/cruise-excursions',
          title: 'Excursions Croisière',
          description: 'Excursions sur mesure avec horaire de retour convenu avant le départ de votre navire.',
        },
        {
          id: 'private',
          path: '/mahe-island-tours?category=private',
          title: 'Expériences Privées',
          description: 'Itinéraires personnalisés pour couples, familles et petits groupes à votre rythme.',
        },
        {
          id: 'turkish',
          path: '/turkish-tours',
          title: 'Tours en Langue Turque',
          description: 'Découvrez Mahé grâce à une expérience guidée dédiée en langue turque.',
        },
        {
          id: 'luggage',
          path: '/luggage-transfer',
          title: 'Transfert de Bagages',
          description: 'Voyagez léger : nous collectons et livrons vos bagages entre aéroport, hôtels, villas et ports.',
        },
      ],
    },
    why: {
      title: 'Pourquoi choisir SY Taxi Touring ?',
      subtitle: 'Hospitalité locale authentique et réservation directe sans intermédiaire.',
      points: [
        { title: 'Expertise locale', detail: 'Des chauffeurs locaux qui connaissent chaque crique et itinéraire panoramique.' },
        { title: 'Transport sûr et fiable', detail: 'Véhicules climatisés et entretenus pour votre confort sur toute l’île.' },
        { title: 'Circuits flexibles', detail: 'Adaptez vos arrêts photo, plages et pauses déjeuner selon vos envies.' },
        { title: 'Avis authentiques', detail: 'Accès direct aux véritables avis Google et TripAdvisor sans fausses notes.' },
        { title: 'Expérience authentique', detail: 'Un accueil chaleureux de l’arrivée au départ en réservation directe.' },
      ],
    },
    destinations: {
      title: 'Lieux emblématiques à visiter',
      subtitle: 'Les incontournables de Mahé sur nos itinéraires privés.',
      outsideMahe: 'Hors de Mahé (Île de Praslin)',
      viewTour: 'Voir le Tour',
    },
    reviewsBanner: {
      title: 'Témoignages vérifiés',
      subtitle: 'Nous ne fabriquons jamais d’avis. Consultez les retours réels sur Google et TripAdvisor.',
      ctaGoogle: 'Avis Google',
      ctaTripadvisor: 'TripAdvisor',
      allReviews: 'Page des Avis',
    },
    finalCta: {
      title: 'Prêt à explorer SY ?',
      subtitle: 'Réservez votre taxi ou visite privée directement avec SY Taxi Touring.',
      button: 'Réserver',
      powered: 'Propulsé par SY Ride',
    },
    footer: {
      tagline: 'Votre île. Votre voyage. Notre priorité.',
      explore: 'Explorer',
      connect: 'Contact Direct',
      privacy: 'Confidentialité',
      terms: 'Conditions Générales',
      admin: 'Espace Propriétaire',
      whatsappDefaultMsg: 'Bonjour SY Taxi Touring. Je souhaite des informations sur vos services de transport et excursions à SY.',
      whatsappLuggageMsg: 'Bonjour SY Taxi Touring. Je souhaite organiser un transfert de bagages à SY.',
    },
  },
  tr: {
    nav: {
      services: 'Hizmetler',
      airport: 'Havalimanı Transfer',
      tours: 'Ada Turları',
      cruise: 'Kruvaziyer Turları',
      turkish: 'Türkçe Turlar',
      luggage: 'Bagaj Transferi',
      about: 'Hakkımızda',
      reviews: 'Yorumlar',
      contact: 'İletişim',
      bookNow: 'Rezervasyon',
    },
    hero: {
      eyebrow: 'Yerel şoförler · Özel rotalar · Unutulmaz ada anıları',
      headline: 'Seyşeller’i Yerel Bir Rehberle Keşfedin.',
      subline: 'Havalimanı Transferleri · Özel Ada Turları · Kruvaziyer Turları · Bagaj Transferi',
      description:
        'Adaya ulaştığınız andan en güzel plajları ve gizli koyları keşfetmenize kadar, SY Taxi Touring ile konforlu ve kişiye özel ulaşım deneyimi yaşayın.',
      ctaPrimary: 'SY Ride ile Rezerve Et',
      ctaSecondary: 'Turlarımızı Keşfet',
    },
    quickBook: {
      serviceLabel: 'Hizmet',
      dateLabel: 'Tarih',
      guestsLabel: 'Kişi sayısı',
      submit: 'Rezerve Et',
      services: {
        airport: 'Havalimanı Transferi',
        island: 'Ada Turları',
        cruise: 'Kruvaziyer Turları',
        private: 'Özel Turlar',
        luggage: 'Bagaj Transferi',
      },
    },
    syRideBanner: {
      eyebrow: 'Resmi Online Rezervasyon Platformu',
      headline: 'Sizin Yolculuğunuz. Sizin Adanız.',
      description:
        'Havalimanı karşılaması, ada turları ve özel transferlerinizi online rezervasyon platformumuz SY Ride üzerinden kolayca planlayın.',
      cta: 'SY Ride’ı Aç',
      playStore: 'Google Play',
      appStore: 'App Store',
    },
    services: {
      sectionTitle: 'Mahé’yi Keşfetmenin Altı Yolu',
      sectionSub: 'Çiftler, aileler ve kruvaziyer misafirleri için konforlu ve güvenilir özel ulaşım.',
      learnMore: 'Detaylı Bilgi',
      cards: [
        {
          id: 'airport',
          path: '/airport-transfers',
          title: 'Havalimanı Transferleri',
          description: 'Havalimanından otelinize, villanıza veya konaklama yerinize güvenli ve konforlu ulaşım.',
        },
        {
          id: 'mahe',
          path: '/mahe-island-tours',
          title: 'Mahé Adası Turları',
          description: 'Mahé’nin en güzel plajlarını, seyir noktalarını ve yerel duraklarını özel araçla keşfedin.',
        },
        {
          id: 'cruise',
          path: '/cruise-excursions',
          title: 'Kruvaziyer Turları',
          description: 'Gemi kalkış saatine uygun dönüş garantili, kişiye özel liman çıkışlı ada turları.',
        },
        {
          id: 'private',
          path: '/mahe-island-tours?category=private',
          title: 'Özel Deneyimler',
          description: 'Aileniz, arkadaşlarınız veya çiftler için tamamen sizin hızınıza göre şekillenen rotalar.',
        },
        {
          id: 'turkish',
          path: '/turkish-tours',
          title: 'Türkçe Rehberli Turlar',
          description: 'Seyşeller’in eşsiz güzelliklerini Türkçe konuşan rehber eşliğinde keşfedin.',
        },
        {
          id: 'luggage',
          path: '/luggage-transfer',
          title: 'Bagaj Transferi',
          description: 'Valizlerinizi havalimanı, otel, villa ve feribot terminali arasında güvenle taşıyoruz.',
        },
      ],
    },
    why: {
      title: 'Neden SY Taxi Touring?',
      subtitle: 'Samimi yerel misafirperverlik ve doğrudan rezervasyon güvencesi.',
      points: [
        { title: 'Yerel Bilgi ve Deneyim', detail: 'Adanın tüm koylarını ve en güzel saatlerini bilen yerel şoförler.' },
        { title: 'Güvenli ve Konforlu Ulaşım', detail: 'Ada yollarına uygun, temiz ve klimalı modern araç filosu.' },
        { title: 'Esnek ve Özel Rotalar', detail: 'Fotoğraf molalarını ve plaj duraklarını dilediğiniz gibi planlayın.' },
        { title: 'Şeffaf Misafir Yorumları', detail: 'Gerçek Google ve TripAdvisor profillerimize doğrudan erişim.' },
        { title: 'Özgün Ada Deneyimi', detail: 'Aracısız doğrudan iletişim ile sıcak ve güvenilir hizmet.' },
      ],
    },
    destinations: {
      title: 'Ziyaret Edilecek Popüler Noktalar',
      subtitle: 'Mahé özel turlarımızdaki öne çıkan duraklar.',
      outsideMahe: 'Mahé Dışında (Praslin Adası)',
      viewTour: 'Turu İncele',
    },
    reviewsBanner: {
      title: 'Gerçek Misafir Deneyimleri',
      subtitle: 'Sahte yorum veya puan yayınlamıyoruz. Doğrulanmış geri bildirimleri Google ve TripAdvisor’da inceleyin.',
      ctaGoogle: 'Google Yorumları',
      ctaTripadvisor: 'TripAdvisor',
      allReviews: 'Yorumlar Sayfası',
    },
    finalCta: {
      title: 'Keşfetmeye Hazır mısınız?',
      subtitle: 'Taksi, transfer veya özel ada turunuzu SY Taxi Touring ile hemen planlayın.',
      button: 'Rezerve Et',
      powered: 'SY Ride Altyapısıyla',
    },
    footer: {
      tagline: 'Sizin Adanız. Sizin Yolculuğunuz. Bizim Önceliğimiz.',
      explore: 'Keşfet',
      connect: 'Doğrudan İletişim',
      privacy: 'Gizlilik Politikası',
      terms: 'Kullanım Koşulları',
      admin: 'Yönetici Paneli',
      whatsappDefaultMsg: 'Merhaba SY Taxi Touring. Seyşeller ulaşım ve Türkçe tur hizmetleriniz hakkında bilgi almak istiyorum.',
      whatsappLuggageMsg: 'Merhaba SY Taxi Touring. Bagaj toplama ve transfer hizmeti hakkında bilgi almak istiyorum.',
    },
  },
};

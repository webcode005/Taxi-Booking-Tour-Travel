<?php

namespace Database\Seeders;

use App\Models\Destination;
use App\Models\InstagramPost;
use App\Models\SiteSetting;
use App\Models\Tour;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $settings = [
            'business_name' => 'SY Taxi Touring',
            'domain' => 'www.SYtaxitours.sc',
            'sy_ride_url' => 'https://www.sytaxitours.sc/sy-ride',
            'google_play_url' => '',
            'app_store_url' => '',
            'whatsapp_primary' => '+2482586620',
            'whatsapp_secondary' => '+2482535694',
            'contact_email' => 'info@SYtaxitours.sc',
            'location' => 'Mahé, SY',
            'instagram_url' => 'https://www.instagram.com/sytaxitours/',
            'instagram_turkish_handle' => '@sytaxitours.tr',
            'instagram_turkish_url' => 'https://www.instagram.com/sytaxitours.tr/',
            'facebook_url' => 'https://www.facebook.com/sytaxitours/',
            'youtube_url' => '',
            'google_business_url' => 'https://www.google.com/maps/search/SY+Taxi+Touring+Mahe+Seychelles',
            'tripadvisor_url' => 'https://www.tripadvisor.com/Search?q=SY+Taxi+Touring+Seychelles',
            'announcement_en' => '',
            'announcement_fr' => '',
            'announcement_tr' => '',
            'hero_headline_en' => 'Explore SY with a Local.',
            'hero_subtitle_en' => 'Airport Transfers · Private Island Tours · Cruise Excursions · Luggage Transfer',
            'luggage_pricing_note' => 'Final pricing is confirmed before collection based on suitcase count, size, and route distance.',
        ];

        foreach ($settings as $key => $value) {
            SiteSetting::updateOrCreate(['key' => $key], ['value' => $value]);
        }

        $tours = [
            [
                'slug' => 'half-day-mahe-discovery',
                'category' => 'mahe-island',
                'title_en' => 'Half-Day Mahé Discovery',
                'title_fr' => 'Découverte de Mahé (Demi-journée)',
                'title_tr' => 'Yarım Gün Mahé Keşif Turu',
                'description_en' => 'A curated private drive covering Victoria, Mission Lodge mountain viewpoint, tea factory slopes, and Beau Vallon Bay with photo stops at your pace.',
                'description_fr' => 'Un circuit privé incluant Victoria, le point de vue de Mission Lodge, la plantation de thé et la baie de Beau Vallon à votre rythme.',
                'description_tr' => 'Victoria, Mission Lodge seyir noktası, çay fabrikası ve Beau Vallon Körfezi duraklarını kapsayan esnek özel ada turu.',
                'duration' => '4 Hours',
                'price_eur' => null,
                'price_label' => 'Quote via SY Ride',
                'highlights' => ['Victoria Clocktower & Market', 'Mission Lodge Lookout', 'Tea Factory Viewpoint', 'Beau Vallon Beach'],
                'is_featured' => true,
                'sort_order' => 1,
            ],
            [
                'slug' => 'full-day-mahe-island-tour',
                'category' => 'mahe-island',
                'title_en' => 'Full-Day Mahé Island Tour',
                'title_fr' => 'Tour complet de Mahé (Journée)',
                'title_tr' => 'Tam Gün Mahé Adası Turu',
                'description_en' => 'Explore both north and south coasts of Mahé with a local driver-guide, visiting hidden granite coves, Port Launay, Takamaka, Anse Royale, and Sauzier Waterfall (subject to access).',
                'description_fr' => 'Découvrez le nord et le sud de Mahé avec un chauffeur-guide local : Port Launay, Takamaka, Anse Royale et la cascade de Sauzier (selon accès).',
                'description_tr' => 'Yerel şoför rehber eşliğinde Port Launay, Takamaka, Anse Royale ve Sauzier Şelalesi (erişime bağlı) dahil tüm adayı keşfedin.',
                'duration' => '7–8 Hours',
                'price_eur' => null,
                'price_label' => 'Quote via SY Ride',
                'highlights' => ['Beau Vallon & Port Launay', 'Mission Lodge', 'Takamaka Coast', 'Anse Royale Lagoon', 'Sauzier Waterfall'],
                'is_featured' => true,
                'sort_order' => 2,
            ],
            [
                'slug' => 'private-customised-tour',
                'category' => 'private',
                'title_en' => 'Private Customised Island Experience',
                'title_fr' => 'Excursion privée sur mesure',
                'title_tr' => 'Kişiye Özel Ada Deneyimi',
                'description_en' => 'Tailor-made itineraries for couples, families, and small groups. Choose your beaches, Creole lunch stops, and photography locations freely.',
                'description_fr' => 'Itinéraires conçus sur mesure pour couples, familles et petits groupes. Choisissez vos plages et arrêts photo librement.',
                'description_tr' => 'Çiftler, aileler ve küçük gruplar için plajları, yerel durakları ve fotoğraf noktalarını sizin belirlediğiniz özel rota.',
                'duration' => 'Flexible (4–8 hrs)',
                'price_eur' => null,
                'price_label' => 'Tailored Quote',
                'highlights' => ['Flexible Departure Time', 'Dedicated Air-Conditioned Vehicle', 'Local Insider Stops', 'Family & Couple Friendly'],
                'is_featured' => true,
                'sort_order' => 3,
            ],
            [
                'slug' => 'cruise-port-shore-excursion',
                'category' => 'cruise',
                'title_en' => 'Cruise Port Private Shore Excursion',
                'title_fr' => 'Excursion privée pour croisiéristes',
                'title_tr' => 'Kruvaziyer Limanı Özel Kıyı Turu',
                'description_en' => 'Direct Port Victoria pickup and guaranteed scheduled return aligned well ahead of your cruise ship departure time.',
                'description_fr' => 'Prise en charge directe au port de Victoria et retour garanti bien avant le départ de votre navire.',
                'description_tr' => 'Port Victoria limanından doğrudan alış ve gemi kalkış saatinden önce güvenli zamanlanmış dönüş garantisi.',
                'duration' => '4–6 Hours',
                'price_eur' => null,
                'price_label' => 'Port Pickup Quote',
                'highlights' => ['Port Victoria Pickup & Drop-off', 'Agreed Return Time Buffer', 'Victoria & Coastal Highlights'],
                'is_featured' => false,
                'sort_order' => 4,
            ],
            [
                'slug' => 'turkish-guided-mahe-tour',
                'category' => 'turkish',
                'title_en' => 'Turkish-Language Mahé Tour',
                'title_fr' => 'Visite de Mahé en turc',
                'title_tr' => 'Türkçe Rehberli Mahé Adası Turu',
                'description_en' => 'Discover Mahé Island comfortably with a Turkish-speaking local guide covering beaches, cultural sights, and hidden coastal viewpoints.',
                'description_fr' => 'Découvrez l’île de Mahé avec un guide parlant turc à travers les plus belles plages et panoramas.',
                'description_tr' => 'Türkçe konuşan rehber eşliğinde Mahé Adası’nın en güzel plajlarını, tarihi noktalarını ve gizli koylarını konforla keşfedin.',
                'duration' => 'Half or Full Day',
                'price_eur' => null,
                'price_label' => 'WhatsApp / SY Ride',
                'highlights' => ['Türkçe Konuşan Rehber', 'Özel Klimalı Araç', 'Esnek Fotoğraf Molaları', 'Otel veya Liman Alışı'],
                'is_featured' => true,
                'sort_order' => 5,
            ],
            [
                'slug' => 'photography-scenic-tour',
                'category' => 'private',
                'title_en' => 'Photography & Scenic Viewpoints Tour',
                'title_fr' => 'Tour photo et points de vue panoramiques',
                'title_tr' => 'Fotoğraf ve Manzara Noktaları Turu',
                'description_en' => 'Timed for the best tropical light across Mahé’s granite headlands, mountain passes, turquoise bays, and coastal overlooks.',
                'description_fr' => 'Un parcours pensé pour la lumière tropicale à travers les plages granitiques et les panoramas de Mahé.',
                'description_tr' => 'Gün ışığının en güzel olduğu saatlerde granit kayalıklar, dağ geçitleri ve turkuaz koylarda özel fotoğraf rotası.',
                'duration' => '5 Hours',
                'price_eur' => null,
                'price_label' => 'Quote via SY Ride',
                'highlights' => ['Golden Hour Routing', 'Granite Coast Stops', 'No Rushed Schedules'],
                'is_featured' => false,
                'sort_order' => 6,
            ],
        ];

        foreach ($tours as $tour) {
            Tour::updateOrCreate(['slug' => $tour['slug']], $tour);
        }

        $destinations = [
            ['slug' => 'beau-vallon', 'name' => 'Beau Vallon', 'island' => 'Mahé', 'is_outside_mahe' => false, 'recommended_tour_slug' => 'half-day-mahe-discovery', 'description_en' => 'Mahé’s iconic wide turquoise bay framed by calm swimming waters, palm-shaded sand, and dramatic mountain silhouettes.', 'description_fr' => 'La célèbre baie turquoise de Mahé aux eaux calmes, bordée de sable fin et de montagnes verdoyantes.', 'description_tr' => 'Sakin turkuaz suları, palmiyeli kumsalı ve dağ manzarasıyla Mahé’nin en ünlü plajı.', 'sort_order' => 1],
            ['slug' => 'victoria', 'name' => 'Victoria', 'island' => 'Mahé', 'is_outside_mahe' => false, 'recommended_tour_slug' => 'half-day-mahe-discovery', 'description_en' => 'The vibrant capital of SY featuring the historic clocktower, Sir Selwyn Selwyn-Clarke Market, and Creole heritage streets.', 'description_fr' => 'La capitale animée avec sa tour de l’horloge historique, son marché local et ses rues créoles.', 'description_tr' => 'Tarihi saat kulesi, yerel pazarı ve Creole kültürüyle ülkenin canlı başkenti.', 'sort_order' => 2],
            ['slug' => 'mission-lodge', 'name' => 'Mission Lodge', 'island' => 'Mahé', 'is_outside_mahe' => false, 'recommended_tour_slug' => 'full-day-mahe-island-tour', 'description_en' => 'Elevated mountain sanctuary overlooking emerald forest canopies and sweeping southern coastal lagoons.', 'description_fr' => 'Un belvédère historique en montagne offrant une vue panoramique sur la forêt tropicale et la côte.', 'description_tr' => 'Tropikal ormanların ve güney sahilinin panoramik manzarasına hakim tarihi dağ seyir noktası.', 'sort_order' => 3],
            ['slug' => 'takamaka', 'name' => 'Takamaka', 'island' => 'Mahé', 'is_outside_mahe' => false, 'recommended_tour_slug' => 'full-day-mahe-island-tour', 'description_en' => 'Wild southern coastline dotted with smooth granite boulders, lush hillsides, and secluded golden coves.', 'description_fr' => 'La côte sud sauvage parsemée de rochers de granit, collines verdoyantes et criques paisibles.', 'description_tr' => 'Granit kayalıkları ve sakin koylarıyla öne çıkan güney sahili bölgesi.', 'sort_order' => 4],
            ['slug' => 'anse-royale', 'name' => 'Anse Royale', 'island' => 'Mahé', 'is_outside_mahe' => false, 'recommended_tour_slug' => 'full-day-mahe-island-tour', 'description_en' => 'Reef-sheltered lagoon stretch along the east coast prized for crystal shallow water and island charm.', 'description_fr' => 'Un lagon protégé par le récif sur la côte est, apprécié pour ses eaux translucides.', 'description_tr' => 'Mercan resifleriyle korunan berrak suları ve yerel dokusuyla doğu kıyısının incisi.', 'sort_order' => 5],
            ['slug' => 'anse-lazio', 'name' => 'Anse Lazio', 'island' => 'Praslin', 'is_outside_mahe' => true, 'recommended_tour_slug' => 'private-customised-tour', 'description_en' => 'World-renowned granite-framed beach located on Praslin Island (outside Mahé — reachable via ferry or domestic flight).', 'description_fr' => 'Plage emblématique située sur l’île de Praslin (hors de Mahé — accessible en ferry ou vol intérieur).', 'description_tr' => 'Praslin Adası’nda yer alan (Mahé dışında — feribot veya iç hat uçuşu ile ulaşılabilir) dünyaca ünlü plaj.', 'sort_order' => 6],
        ];

        foreach ($destinations as $dest) {
            Destination::updateOrCreate(['slug' => $dest['slug']], $dest);
        }

        // Note: No fabricated customer reviews are seeded. Authentic reviews are
        // added or approved by the business owner via the Admin Dashboard.
        InstagramPost::query()->firstOrCreate(
            ['permalink' => 'https://www.instagram.com/sytaxitours.tr/'],
            [
                'caption_tr' => 'Mahé kıyılarında gün batımı ve özel ada turu anıları',
                'caption_en' => 'Golden hour coastal drives on Mahé Island',
                'media_type' => 'reel',
                'image_url' => '/src/assets/images/hero_mahe_coast_1798262501209.jpg',
                'sort_order' => 1,
            ]
        );
    }
}

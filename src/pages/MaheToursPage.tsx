import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowUpRight, Clock, MapPin, MessageCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { IMAGES } from '../data/images';
import { buildWhatsAppUrl, getLocalizedField } from '../utils/validation';
import { SmartImage } from '../components/SmartImage';
import { PageEnter, Reveal } from '../components/MotionPrimitives';

const ATTRACTIONS = [
  'Victoria — the capital of SY',
  'Beau Vallon Beach',
  'Mission Lodge Lookout',
  'Port Launay Marine Bay',
  'Anse Royale Lagoon',
  'Takamaka Coastline',
  'SY Tea Factory',
  'Sauzier Waterfall (subject to access)',
  'Scenic mountain passes & local stops',
];

export const MaheToursPage: React.FC = () => {
  const { tours, locale, settings, openBooking } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category') || 'all';
  const [category, setCategory] = useState(initialCat);

  const visibleTours = useMemo(() => {
    if (category === 'all') return tours;
    return tours.filter((t) => t.category === category);
  }, [tours, category]);

  const filters = [
    { id: 'all', label: 'All Tours' },
    { id: 'mahe-island', label: 'Island Sightseeing' },
    { id: 'private', label: 'Private Custom' },
    { id: 'cruise', label: 'Cruise Shore' },
    { id: 'turkish', label: 'Turkish Guided' },
  ];

  const handleFilter = (id: string) => {
    setCategory(id);
    if (id === 'all') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', id);
    }
    setSearchParams(searchParams, { replace: true });
  };

  return (
    <PageEnter>
      <section className="relative bg-navy text-white overflow-hidden">
        <SmartImage
          src={IMAGES.maheIslandTour}
          alt="Mission Lodge scenic mountain overlook in Mahé"
          eager
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <p className="text-sm font-medium text-teal-200">Explore SY with a Local</p>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-extrabold tracking-tight max-w-3xl text-balance">
            Discover the Beauty of Mahé Island
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
            From coastal views and quiet granite beaches to Creole villages, cultural sights, and mountain viewpoints — experience the island at your own pace.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-6" role="tablist" aria-label="Filter tours">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={category === f.id}
              onClick={() => handleFilter(f.id)}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                category === f.id
                  ? 'bg-navy text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Dynamic Tours Catalog */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {visibleTours.map((tour, idx) => {
            const title = getLocalizedField(tour, 'title', locale);
            const desc = getLocalizedField(tour, 'description', locale);
            const waUrl = buildWhatsAppUrl(
              settings.whatsapp_primary,
              `Hello SY Taxi Touring. I would like to enquire about: ${title}.`
            );

            return (
              <Reveal key={tour.id} delay={idx * 0.04}>
                <article className="flex flex-col h-full rounded-2xl border border-slate-200 overflow-hidden bg-white">
                  <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                    <SmartImage
                      src={tour.image_url || IMAGES.maheIslandTour}
                      alt={title}
                      className="h-full w-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center gap-2 text-xs text-slate-500 tabular-nums">
                      <Clock className="h-3.5 w-3.5 text-ocean" />
                      <span>{tour.duration}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-navy">
                        {tour.price_eur !== null ? `€${tour.price_eur}` : tour.price_label}
                      </span>
                    </div>
                    <h2 className="mt-2 font-display text-xl font-bold text-navy">{title}</h2>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">{desc}</p>

                    {tour.highlights?.length > 0 && (
                      <ul className="mt-4 pt-4 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">
                        {tour.highlights.slice(0, 4).map((h) => (
                          <li key={h} className="flex items-center gap-2">
                            <MapPin className="h-3.5 w-3.5 text-ocean shrink-0" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="mt-6 flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => openBooking(title)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-sun px-4 py-2.5 text-xs font-bold text-navy hover:bg-sun-hover transition-colors"
                      >
                        Book Tour
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Enquire on WhatsApp about ${title}`}
                        className="inline-flex items-center justify-center rounded-xl border border-slate-300 p-2.5 text-navy hover:border-ocean hover:text-ocean transition-colors"
                      >
                        <MessageCircle className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {visibleTours.length === 0 && (
          <div className="py-16 text-center text-slate-500 text-sm">
            No tours found in this category yet. Select All Tours to view every available journey.
          </div>
        )}

        {/* Featured Mahé Attractions Checklist */}
        <Reveal className="mt-20 rounded-2xl bg-sand/60 border border-sand-border p-8 sm:p-10">
          <h2 className="font-display text-2xl font-bold text-navy">
            Featured Mahé Attractions
          </h2>
          <p className="mt-2 text-sm text-slate-700 max-w-2xl">
            Combine your favourite beaches, heritage stops, and scenic viewpoints into one private itinerary.
          </p>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-3 text-sm text-navy/90">
            {ATTRACTIONS.map((spot) => (
              <div key={spot} className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-ocean shrink-0" />
                <span>{spot}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </section>
    </PageEnter>
  );
};

import React from 'react';
import { Anchor, ArrowUpRight, CheckCircle2, Clock, MessageCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { IMAGES } from '../data/images';
import { buildWhatsAppUrl } from '../utils/validation';
import { SmartImage } from '../components/SmartImage';
import { PageEnter, Reveal } from '../components/MotionPrimitives';

export const CruiseExcursionsPage: React.FC = () => {
  const { settings, openBooking } = useApp();

  const features = [
    { title: 'Port Victoria Pickup & Drop-off', detail: 'Meet your local driver directly beside the cruise terminal gate at your arrival time.' },
    { title: 'Private Island Sightseeing', detail: 'Skip crowded coaches and explore Mahé beaches and viewpoints strictly with your party.' },
    { title: 'Flexible Tour Arrangements', detail: 'Adapt route pacing effortlessly to match your port call window — 3, 4, 6, or 8 hours.' },
    { title: 'Scenic Viewpoints & Beaches', detail: 'Visit Mission Lodge, Beau Vallon, and granite coastal coves along the island loop.' },
    { title: 'Victoria & Local Attractions', detail: 'Time for the clocktower, local craft stalls, spice market, and Creole heritage stops.' },
    { title: 'Guaranteed Return Scheduling', detail: 'We agree on a firm port return buffer with every guest well ahead of ship departure.' },
  ];

  const waUrl = buildWhatsAppUrl(
    settings.whatsapp_primary,
    'Hello SY Taxi Touring. We are arriving by cruise ship at Port Victoria and would like to book a shore excursion.'
  );

  return (
    <PageEnter>
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-teal-300">
              <Anchor className="h-4 w-4" />
              <span>Port Victoria Shore Excursions</span>
            </div>
            <h1 className="mt-3 font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-balance">
              Discover SY During Your Cruise Stop
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed">
              Make the most of your port day with personalised private transportation and island sightseeing built around your ship’s exact arrival and departure schedule.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => openBooking('Cruise Shore Excursion')}
                className="inline-flex items-center gap-2 rounded-xl bg-sun px-6 py-3.5 text-sm font-bold text-navy hover:bg-sun-hover transition-colors"
              >
                Book Your Shore Excursion
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-5 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                Coordinate via WhatsApp
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 overflow-hidden rounded-2xl aspect-[4/3]">
            <SmartImage
              src={IMAGES.cruiseExcursion}
              alt="White cruise ship docked at Port Victoria harbor with emerald Mahé mountains"
              eager
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <Reveal className="rounded-2xl bg-sand/70 border border-sand-border p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center gap-5">
          <Clock className="h-8 w-8 text-ocean shrink-0" />
          <div>
            <h2 className="font-display text-lg font-bold text-navy">
              Ship Departure Timing Guarantee
            </h2>
            <p className="mt-1 text-sm text-slate-700 leading-relaxed">
              Before leaving Port Victoria, we confirm your vessel’s all-aboard deadline and agree on a generous return margin so you enjoy every viewpoint without watching the clock.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
          {features.map((feat) => (
            <Reveal key={feat.title} className="pt-5 border-t border-slate-200">
              <CheckCircle2 className="h-5 w-5 text-ocean" />
              <h3 className="mt-3 font-display text-lg font-bold text-navy">{feat.title}</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{feat.detail}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </PageEnter>
  );
};

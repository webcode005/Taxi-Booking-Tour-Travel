import React from 'react';
import { ArrowUpRight, Check, Luggage, MessageCircle, Plane } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { IMAGES } from '../data/images';
import { buildWhatsAppUrl } from '../utils/validation';
import { SmartImage } from '../components/SmartImage';
import { PageEnter, Reveal } from '../components/MotionPrimitives';

export const AirportTransfersPage: React.FC = () => {
  const { settings, openBooking } = useApp();

  const audience = [
    'Individual travellers',
    'Couples & honeymooners',
    'Families with children',
    'Small & large groups',
    'Hotel, villa & guesthouse guests',
    'Business travellers',
  ];

  const services = [
    {
      title: 'Airport to Hotel Transfers',
      detail: 'Direct meet-and-greet arrival transfer from SY International Airport to your resort or villa.',
    },
    {
      title: 'Hotel to Airport Transfers',
      detail: 'Punctual departure pickups scheduled carefully around international and domestic flights.',
    },
    {
      title: 'Airport to Guesthouse & Villa',
      detail: 'Door-to-door navigation across Mahé hillsides and coastal bays without hidden delays.',
    },
    {
      title: 'Private Direct Transportation',
      detail: 'No shared shuttle waits — your vehicle departs strictly for your party.',
    },
    {
      title: 'Pre-Arranged Pickups',
      detail: 'Confirm flight details ahead of arrival through SY Ride or WhatsApp.',
    },
    {
      title: 'Luggage Assistance',
      detail: 'Generous boot space and loading help, subject to selected vehicle capacity.',
    },
  ];

  const waUrl = buildWhatsAppUrl(
    settings.whatsapp_primary,
    'Hello SY Taxi Touring. I would like to arrange an airport transfer in SY.'
  );

  return (
    <PageEnter>
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-teal-300">
              <Plane className="h-4 w-4" />
              <span>Your journey begins the moment you arrive</span>
            </div>
            <h1 className="mt-3 font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-balance">
              Airport Transfers in SY
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed">
              Enjoy comfortable and reliable airport transportation with SY Taxi Touring. Whether you are arriving for a holiday, departing after an unforgettable stay, or travelling between accommodations, we provide dependable local service.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => openBooking('Airport Transfers')}
                className="inline-flex items-center gap-2 rounded-xl bg-sun px-6 py-3.5 text-sm font-bold text-navy hover:bg-sun-hover transition-colors"
              >
                Book Your Airport Transfer
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-5 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Enquiry
              </a>
            </div>
          </div>
          <div className="lg:col-span-6 overflow-hidden rounded-2xl aspect-[4/3]">
            <SmartImage
              src={IMAGES.airportTransfer}
              alt="Airport arrival transfer minivan and local driver in SY"
              eager
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy">
              Ideal for every traveller
            </h2>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed">
              Pre-book privately via SY Ride for calm, air-conditioned arrival and departure transport across Mahé.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-slate-700">
              {audience.map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-ocean shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 rounded-xl bg-sand/70 p-4 border border-sand-border flex items-start gap-3 text-xs text-navy/85 leading-relaxed">
              <Luggage className="h-4 w-4 text-ocean shrink-0 mt-0.5" />
              <span>
                Travelling with extra suitcases or oversized equipment? Mention it during booking or ask about our dedicated Luggage Transfer service.
              </span>
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-8">
            {services.map((svc, idx) => (
              <div key={svc.title} className="pt-5 border-t border-slate-200">
                <p className="font-mono text-xs text-ocean tabular-nums">0{idx + 1}</p>
                <h3 className="mt-1 font-display text-lg font-bold text-navy">{svc.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{svc.detail}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>
    </PageEnter>
  );
};

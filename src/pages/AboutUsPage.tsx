import React from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { IMAGES } from '../data/images';
import { SmartImage } from '../components/SmartImage';
import { PageEnter, Reveal } from '../components/MotionPrimitives';

export const AboutUsPage: React.FC = () => {
  const { openBooking } = useApp();

  const commitments = [
    { title: 'Professional service', detail: 'Punctual communication, spotless vehicles, and warm local courtesy on every transfer.' },
    { title: 'Customer satisfaction', detail: 'We listen to your pace and preferences rather than rushing through fixed scripts.' },
    { title: 'Convenient booking', detail: 'Seamless direct scheduling via SY Ride and instant WhatsApp support.' },
    { title: 'Local knowledge', detail: 'Authentic insights into Mahé’s beaches, viewpoints, heritage towns, and quiet roads.' },
    { title: 'Safe & comfortable journeys', detail: 'Carefully maintained, air-conditioned transport suited to island terrain.' },
  ];

  return (
    <PageEnter>
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold text-ocean">About SY Taxi Touring</p>
            <h1 className="mt-2 font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-navy text-balance">
              Your Local Transport and Tourism Partner in SY
            </h1>
            <div className="mt-6 space-y-4 text-base text-slate-600 leading-relaxed">
              <p>
                SY Taxi Touring is dedicated to providing convenient transportation and personalised tourism experiences to visitors exploring our beautiful islands.
              </p>
              <p>
                We believe that discovering SY should be comfortable, enjoyable, and memorable. Through local knowledge, attentive drivers, and straightforward direct booking through SY Ride, we turn every ride into an easy part of your holiday.
              </p>
              <p>
                Whether you need an airport transfer, private Mahé sightseeing tour, cruise shore excursion, Turkish-language guided tour, or luggage delivery, SY Taxi Touring is ready to assist.
              </p>
            </div>
            <div className="mt-8">
              <button
                type="button"
                onClick={() => openBooking('Private Island Tour')}
                className="inline-flex items-center gap-2 rounded-xl bg-sun px-6 py-3.5 text-sm font-bold text-navy hover:bg-sun-hover transition-colors"
              >
                Plan Your Journey
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 overflow-hidden rounded-2xl aspect-[4/3]">
            <SmartImage
              src={IMAGES.heroMaheCoast}
              alt="SY Taxi Touring white SUV along the scenic granite coastline of Mahé"
              eager
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <Reveal className="mt-20 rounded-2xl bg-sand/65 border border-sand-border p-8 sm:p-12">
          <p className="text-xs font-semibold text-ocean">Our Mission</p>
          <p className="mt-3 font-display text-2xl sm:text-3xl font-bold text-navy max-w-3xl leading-snug text-balance">
            To provide reliable, convenient, and personalised transportation and tourism services while helping visitors discover the true beauty of our islands.
          </p>
        </Reveal>

        <div className="mt-20">
          <h2 className="font-display text-3xl font-bold text-navy">Our Commitment</h2>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
            {commitments.map((item) => (
              <Reveal key={item.title} className="pt-5 border-t border-slate-200">
                <CheckCircle2 className="h-5 w-5 text-ocean" />
                <h3 className="mt-3 font-display text-lg font-bold text-navy">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.detail}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </PageEnter>
  );
};

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  ChevronDown,
  ExternalLink,
  MapPin,
  ShieldCheck,
  Smartphone,
  Star,
  Users,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { IMAGES } from '../data/images';
import { getLocalizedField, sanitizeUrl } from '../utils/validation';
import { SmartImage } from '../components/SmartImage';
import { Reveal } from '../components/MotionPrimitives';

const SERVICE_IMAGES: Record<string, string> = {
  airport: IMAGES.airportTransfer,
  mahe: IMAGES.maheIslandTour,
  cruise: IMAGES.cruiseExcursion,
  private: IMAGES.beauVallonBeach,
  turkish: IMAGES.heroMaheCoast,
  luggage: IMAGES.luggageTransfer,
};

export const HomePage: React.FC = () => {
  const { t, locale, settings, destinations, reviews, openBooking } = useApp();
  const navigate = useNavigate();

  const [quickService, setQuickService] = useState('airport');
  const [quickDate, setQuickDate] = useState('');
  const [quickPassengers, setQuickPassengers] = useState(2);

  const handleQuickBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (quickService === 'luggage') {
      navigate('/luggage-transfer');
      return;
    }
    const labelMap: Record<string, string> = {
      airport: t.quickBook.services.airport,
      island: t.quickBook.services.island,
      cruise: t.quickBook.services.cruise,
      private: t.quickBook.services.private,
    };
    openBooking(labelMap[quickService] || t.quickBook.services.island, quickDate, quickPassengers);
  };

  return (
    <div className="bg-white">
      {/* 1. Hero Section */}
      <section className="relative min-h-[66vh] lg:min-h-[70vh] flex items-end overflow-hidden bg-navy">
        <SmartImage
          src={IMAGES.heroMaheCoast}
          alt="Mahé Island coastline with granite boulders, turquoise ocean, and white touring vehicle"
          eager
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/45 to-navy/20"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-28 pb-16 lg:pb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl"
          >
            <p className="text-sm font-medium text-teal-200 tracking-wide">
              {t.hero.eyebrow}
            </p>
            <h1 className="mt-3 font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-extrabold tracking-tight text-white leading-[1.06] text-balance">
              {locale === 'en' && settings.hero_headline_en
                ? settings.hero_headline_en
                : t.hero.headline}
            </h1>
            <p className="mt-4 text-sm sm:text-base font-medium text-sand/95">
              {locale === 'en' && settings.hero_subtitle_en
                ? settings.hero_subtitle_en
                : t.hero.subline}
            </p>
            <p className="mt-5 max-w-2xl text-base sm:text-lg text-slate-100/90 leading-relaxed">
              {t.hero.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => openBooking('Island Tours')}
                className="inline-flex items-center gap-2 rounded-xl bg-sun px-6 py-3.5 text-sm font-bold text-navy hover:bg-sun-hover transition-all duration-200 hover:-translate-y-0.5 shadow-lg"
              >
                {t.hero.ctaPrimary}
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <Link
                to="/mahe-island-tours"
                className="inline-flex items-center gap-2 rounded-xl border border-white/40 bg-white/10 backdrop-blur-xs px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/20 transition-colors"
              >
                {t.hero.ctaSecondary}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Full-Width Quick Booking Strip */}
      <section className="relative z-20 -mt-8 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <form
          onSubmit={handleQuickBook}
          className="rounded-2xl bg-white p-5 sm:p-6 shadow-xl border border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end"
          aria-label="Quick booking form"
        >
          <div>
            <label htmlFor="quick-service" className="block text-xs font-semibold text-slate-600 mb-1.5">
              {t.quickBook.serviceLabel}
            </label>
            <div className="relative">
              <select
                id="quick-service"
                value={quickService}
                onChange={(e) => setQuickService(e.target.value)}
                className="w-full appearance-none rounded-xl border border-slate-300 bg-slate-50 pl-3.5 pr-10 py-3 text-sm font-medium text-navy focus:border-ocean focus:bg-white focus:outline-none cursor-pointer"
              >
                <option value="airport">{t.quickBook.services.airport}</option>
                <option value="island">{t.quickBook.services.island}</option>
                <option value="cruise">{t.quickBook.services.cruise}</option>
                <option value="private">{t.quickBook.services.private}</option>
                <option value="luggage">{t.quickBook.services.luggage}</option>
              </select>
              <ChevronDown className="h-4 w-4 text-slate-500 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          <div>
            <label htmlFor="quick-date" className="block text-xs font-semibold text-slate-600 mb-1.5">
              {t.quickBook.dateLabel}
            </label>
            <div className="relative">
              <input
                id="quick-date"
                type="date"
                value={quickDate}
                onChange={(e) => setQuickDate(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-3 text-sm font-medium text-navy tabular-nums focus:border-ocean focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="quick-passengers" className="block text-xs font-semibold text-slate-600 mb-1.5">
              {t.quickBook.guestsLabel}
            </label>
            <div className="relative flex items-center">
              <Users className="h-4 w-4 text-slate-400 absolute left-3.5 pointer-events-none" />
              <input
                id="quick-passengers"
                type="number"
                min={1}
                max={20}
                value={quickPassengers}
                onChange={(e) => setQuickPassengers(Math.max(1, Math.min(20, Number(e.target.value) || 1)))}
                className="w-full rounded-xl border border-slate-300 bg-slate-50 pl-10 pr-3.5 py-3 text-sm font-medium text-navy tabular-nums focus:border-ocean focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-sun px-5 py-3 text-sm font-bold text-navy hover:bg-sun-hover transition-colors h-[46px]"
          >
            <Calendar className="h-4 w-4" />
            {t.quickBook.submit}
          </button>
        </form>
      </section>

      {/* 3. Main Six Service Cards */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        <Reveal>
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-navy text-balance">
              {t.services.sectionTitle}
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              {t.services.sectionSub}
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {t.services.cards.map((card, idx) => (
            <Reveal key={card.id} delay={idx * 0.05}>
              <article className="group flex flex-col h-full">
                <Link
                  to={card.path}
                  className="block overflow-hidden rounded-2xl aspect-[4/3] bg-slate-100"
                >
                  <SmartImage
                    src={SERVICE_IMAGES[card.id] || IMAGES.maheIslandTour}
                    alt={card.title}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </Link>
                <div className="mt-5 flex-1 flex flex-col">
                  <p className="text-xs font-medium text-ocean tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold text-navy group-hover:text-ocean transition-colors">
                    <Link to={card.path}>{card.title}</Link>
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">
                    {card.description}
                  </p>
                  <div className="mt-4 pt-3 border-t border-slate-100">
                    <Link
                      to={card.path}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-ocean transition-colors"
                    >
                      {t.services.learnMore}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 4. SY Ride Promotional Banner */}
      <section className="bg-navy text-white overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-7">
            <p className="text-sm font-medium text-teal-300">{t.syRideBanner.eyebrow}</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white text-balance">
              {t.syRideBanner.headline}
            </h2>
            <p className="mt-5 text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed">
              {t.syRideBanner.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => openBooking('SY Ride Transfer')}
                className="inline-flex items-center gap-2 rounded-xl bg-sun px-6 py-3.5 text-sm font-bold text-navy hover:bg-sun-hover transition-colors"
              >
                {t.syRideBanner.cta}
                <ArrowUpRight className="h-4 w-4" />
              </button>

              {settings.google_play_url && (
                <a
                  href={sanitizeUrl(settings.google_play_url)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-4 py-3 text-sm font-medium text-white hover:bg-white/10 transition-colors"
                >
                  <Smartphone className="h-4 w-4 text-teal-300" />
                  {t.syRideBanner.playStore}
                </a>
              )}
              {settings.app_store_url && (
                <a
                  href={sanitizeUrl(settings.app_store_url)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-4 py-3 text-sm font-medium text-white hover:bg-white/10 transition-colors"
                >
                  <Smartphone className="h-4 w-4 text-teal-300" />
                  {t.syRideBanner.appStore}
                </a>
              )}
            </div>
            {!settings.google_play_url && !settings.app_store_url && (
              <p className="mt-4 text-xs text-slate-400">
                Web booking active now · Mobile app store links can be activated anytime from Owner Admin.
              </p>
            )}
          </Reveal>

          {/* Refined CSS Smartphone App Preview */}
          <Reveal delay={0.1} className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-[270px] rounded-[2.5rem] bg-slate-900 p-3 shadow-2xl border border-white/15">
              <div className="rounded-[2rem] bg-white text-navy overflow-hidden">
                <div className="bg-ocean px-5 pt-7 pb-5 text-white">
                  <p className="text-xs text-teal-100">Official Platform</p>
                  <p className="font-display text-xl font-extrabold tracking-tight mt-0.5">SY Ride</p>
                </div>
                <div className="p-5 space-y-4">
                  <div className="space-y-1">
                    <p className="text-xs text-slate-500">Pickup</p>
                    <p className="text-sm font-semibold text-navy">SY International Airport</p>
                  </div>
                  <div className="h-px bg-slate-100" />
                  <div className="space-y-1">
                    <p className="text-xs text-slate-500">Destination</p>
                    <p className="text-sm font-semibold text-navy">Beau Vallon Beach Resort</p>
                  </div>
                  <div className="h-px bg-slate-100" />
                  <div className="flex items-center justify-between text-xs text-slate-600 tabular-nums">
                    <span>Private Vehicle</span>
                    <span>Direct Rate</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => openBooking('Airport Transfers')}
                    className="w-full rounded-xl bg-sun py-2.5 text-xs font-bold text-navy hover:bg-sun-hover transition-colors"
                  >
                    Book This Journey
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. Why Choose SY Taxi Touring */}
      <section className="bg-sand/55 border-y border-sand-border/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <Reveal className="lg:col-span-5">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-navy text-balance">
              {t.why.title}
            </h2>
            <p className="mt-4 text-base text-slate-700 leading-relaxed max-w-md">
              {t.why.subtitle}
            </p>
            <div className="mt-8 overflow-hidden rounded-2xl aspect-[4/3]">
              <SmartImage
                src={IMAGES.airportTransfer}
                alt="Welcoming local SY Taxi Touring driver beside white executive minivan"
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>

          <div className="lg:col-span-7 divide-y divide-sand-border">
            {t.why.points.map((point, index) => (
              <Reveal key={point.title} delay={index * 0.05} className="py-6 first:pt-0">
                <div className="flex items-start gap-5">
                  <span className="font-mono text-sm font-medium text-ocean pt-1 tabular-nums">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-bold text-navy">{point.title}</h3>
                    <p className="mt-1.5 text-sm sm:text-base text-slate-700 leading-relaxed">
                      {point.detail}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Popular Destinations in Mahé */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-navy text-balance">
              {t.destinations.title}
            </h2>
            <p className="mt-3 text-base text-slate-600">{t.destinations.subtitle}</p>
          </div>
          <Link
            to="/mahe-island-tours"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ocean hover:text-ocean-dark whitespace-nowrap shrink-0"
          >
            {t.hero.ctaSecondary}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((dest, idx) => (
            <Reveal key={dest.id} delay={idx * 0.04}>
              <article className="group">
                <div className="overflow-hidden rounded-2xl aspect-[4/3] bg-slate-100">
                  <SmartImage
                    src={dest.image_url || IMAGES.beauVallonBeach}
                    alt={`${dest.name}, ${dest.island}`}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="mt-4">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <MapPin className="h-3.5 w-3.5 text-ocean" />
                    <span>{dest.is_outside_mahe ? t.destinations.outsideMahe : `${dest.island} Island`}</span>
                  </div>
                  <h3 className="mt-1 font-display text-xl font-bold text-navy">{dest.name}</h3>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                    {getLocalizedField(dest, 'description', locale)}
                  </p>
                  <Link
                    to="/mahe-island-tours"
                    className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-ocean hover:text-ocean-dark"
                  >
                    {t.destinations.viewTour}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 7. Customer Reviews Integration (Authentic — Zero Fabricated Ratings) */}
      <section className="bg-slate-50 border-t border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-ocean">
                <ShieldCheck className="h-4 w-4" />
                <span>Verified External Profiles</span>
              </div>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-navy">
                {t.reviewsBanner.title}
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                {t.reviewsBanner.subtitle}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={sanitizeUrl(settings.google_business_url)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-white border border-slate-300 px-5 py-3 text-sm font-semibold text-navy hover:border-ocean transition-colors"
              >
                {t.reviewsBanner.ctaGoogle}
                <ExternalLink className="h-4 w-4 text-ocean" />
              </a>
              <a
                href={sanitizeUrl(settings.tripadvisor_url)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-white border border-slate-300 px-5 py-3 text-sm font-semibold text-navy hover:border-ocean transition-colors"
              >
                {t.reviewsBanner.ctaTripadvisor}
                <ExternalLink className="h-4 w-4 text-ocean" />
              </a>
            </div>
          </Reveal>

          {reviews.length > 0 ? (
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
              {reviews.slice(0, 3).map((rev) => (
                <article key={rev.id} className="rounded-2xl bg-white p-6 border border-slate-200">
                  <div className="flex items-center gap-1 text-sun-hover" aria-label={`${rev.rating} out of 5 stars`}>
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="mt-4 text-sm text-slate-700 leading-relaxed">“{rev.comment}”</p>
                  <div className="mt-5 pt-4 border-t border-slate-100 text-xs text-slate-500">
                    <span className="font-semibold text-navy">{rev.author_name}</span>
                    {rev.origin_country && (
                      <>
                        <span aria-hidden="true"> · </span>
                        <span>{rev.origin_country}</span>
                      </>
                    )}
                    <span aria-hidden="true"> · </span>
                    <span className="capitalize">{rev.source}</span>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-2xl bg-white p-8 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="max-w-xl">
                <h3 className="font-display text-lg font-bold text-navy">
                  Genuine traveller stories appear here
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">
                  To uphold full authenticity, we never display invented testimonials. Guests may share feedback on our Reviews page for owner verification, or view live reviews on Google and TripAdvisor.
                </p>
              </div>
              <Link
                to="/reviews"
                className="inline-flex items-center gap-2 rounded-xl bg-ocean px-5 py-3 text-sm font-semibold text-white hover:bg-ocean-dark transition-colors whitespace-nowrap shrink-0"
              >
                {t.reviewsBanner.allReviews}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* 8. Final Booking Section */}
      <section className="relative overflow-hidden bg-ocean-dark text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 text-center">
          <Reveal>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-balance">
              {t.finalCta.title}
            </h2>
            <p className="mt-4 text-base sm:text-lg text-teal-100 max-w-xl mx-auto">
              {t.finalCta.subtitle}
            </p>
            <div className="mt-8 flex flex-col items-center gap-2.5">
              <button
                type="button"
                onClick={() => openBooking('Private Island Tour')}
                className="inline-flex items-center gap-2 rounded-xl bg-sun px-8 py-4 text-base font-bold text-navy hover:bg-sun-hover transition-all duration-200 hover:-translate-y-0.5 shadow-lg"
              >
                {t.finalCta.button}
                <ArrowUpRight className="h-5 w-5" />
              </button>
              <span className="text-xs text-teal-100/90">{t.finalCta.powered}</span>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

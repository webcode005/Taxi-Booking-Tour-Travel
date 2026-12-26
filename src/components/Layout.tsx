import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronDown,
  Facebook,
  Globe,
  Instagram,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { buildWhatsAppUrl, sanitizeUrl } from '../utils/validation';
import type { Locale } from '../types/api';
import { SyRideModal } from './SyRideModal';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { t, locale, setLocale, settings, openBooking } = useApp();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isLuggagePage = location.pathname.startsWith('/luggage-transfer');
  const floatingWaMsg = isLuggagePage ? t.footer.whatsappLuggageMsg : t.footer.whatsappDefaultMsg;
  const floatingWaUrl = buildWhatsAppUrl(settings.whatsapp_primary, floatingWaMsg);

  const announcement =
    locale === 'fr'
      ? settings.announcement_fr
      : locale === 'tr'
        ? settings.announcement_tr
        : settings.announcement_en;

  const serviceLinks = [
    { to: '/airport-transfers', label: t.nav.airport },
    { to: '/mahe-island-tours', label: t.nav.tours },
    { to: '/cruise-excursions', label: t.nav.cruise },
    { to: '/luggage-transfer', label: t.nav.luggage },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      {announcement && (
        <div className="bg-navy text-white text-xs py-2 px-4 text-center">
          {announcement}
        </div>
      )}

      <header
        className={`sticky top-0 z-40 transition-colors duration-200 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs'
            : 'bg-white border-b border-slate-100'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <Link
            to="/"
            className="font-display text-lg font-extrabold tracking-[-0.015em] text-navy whitespace-nowrap shrink-0"
          >
            SY Taxi <span className="text-ocean ml-0.5">Touring</span>
          </Link>

          {/* Zone 2: 5 clean single-line navigation links */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-700">
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                type="button"
                aria-expanded={servicesOpen}
                onClick={() => setServicesOpen((v) => !v)}
                className="flex items-center gap-1 py-2 hover:text-ocean transition-colors whitespace-nowrap shrink-0"
              >
                {t.nav.services}
                <ChevronDown className="h-3.5 w-3.5" />
              </button>
              <AnimatePresence>
                {servicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.16 }}
                    className="absolute left-0 top-full w-56 pt-2"
                  >
                    <div className="rounded-xl bg-white p-2 shadow-lg border border-slate-200">
                      {serviceLinks.map((item) => (
                        <Link
                          key={item.to}
                          to={item.to}
                          className="block rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-sand/70 hover:text-navy transition-colors"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <NavLink
              to="/turkish-tours"
              className={({ isActive }) =>
                `py-2 whitespace-nowrap shrink-0 transition-colors ${
                  isActive ? 'text-ocean font-semibold' : 'hover:text-ocean'
                }`
              }
            >
              {t.nav.turkish}
            </NavLink>
            <NavLink
              to="/about-us"
              className={({ isActive }) =>
                `py-2 whitespace-nowrap shrink-0 transition-colors ${
                  isActive ? 'text-ocean font-semibold' : 'hover:text-ocean'
                }`
              }
            >
              {t.nav.about}
            </NavLink>
            <NavLink
              to="/reviews"
              className={({ isActive }) =>
                `py-2 whitespace-nowrap shrink-0 transition-colors ${
                  isActive ? 'text-ocean font-semibold' : 'hover:text-ocean'
                }`
              }
            >
              {t.nav.reviews}
            </NavLink>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `py-2 whitespace-nowrap shrink-0 transition-colors ${
                  isActive ? 'text-ocean font-semibold' : 'hover:text-ocean'
                }`
              }
            >
              {t.nav.contact}
            </NavLink>
          </nav>

          {/* Zone 3: Language + Primary Yellow Book Now Action */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden sm:flex items-center gap-1 text-slate-600">
              <Globe className="h-4 w-4 text-slate-400" aria-hidden="true" />
              <label htmlFor="lang-select" className="sr-only">
                Language
              </label>
              <select
                id="lang-select"
                value={locale}
                onChange={(e) => setLocale(e.target.value as Locale)}
                className="bg-transparent text-xs font-semibold text-navy focus:outline-none cursor-pointer"
              >
                <option value="en">EN</option>
                <option value="fr">FR</option>
                <option value="tr">TR</option>
              </select>
            </div>

            <button
              type="button"
              onClick={() => openBooking('Island Tours')}
              className="hidden sm:inline-flex items-center justify-center rounded-lg bg-sun px-4 py-2 text-xs font-bold text-navy hover:bg-sun-hover transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.bookNow}
            </button>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden inline-flex items-center justify-center rounded-lg p-2 text-navy hover:bg-slate-100 transition-colors"
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden overflow-hidden border-t border-slate-200 bg-white"
            >
              <nav aria-label="Mobile navigation" className="px-4 py-4 space-y-1">
                {[
                  { to: '/', label: 'Home' },
                  { to: '/airport-transfers', label: t.nav.airport },
                  { to: '/mahe-island-tours', label: t.nav.tours },
                  { to: '/cruise-excursions', label: t.nav.cruise },
                  { to: '/turkish-tours', label: t.nav.turkish },
                  { to: '/luggage-transfer', label: t.nav.luggage },
                  { to: '/about-us', label: t.nav.about },
                  { to: '/reviews', label: t.nav.reviews },
                  { to: '/contact', label: t.nav.contact },
                ].map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-800 hover:bg-sand/60"
                  >
                    {item.label}
                  </Link>
                ))}

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-1" role="group" aria-label="Language switcher">
                    {(['en', 'fr', 'tr'] as Locale[]).map((code) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => setLocale(code)}
                        className={`px-2.5 py-1.5 rounded-md text-xs font-semibold uppercase ${
                          locale === code ? 'bg-navy text-white' : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {code}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      openBooking('Island Tours');
                    }}
                    className="rounded-lg bg-sun px-4 py-2 text-xs font-bold text-navy hover:bg-sun-hover"
                  >
                    {t.nav.bookNow}
                  </button>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="bg-navy text-slate-200 border-t border-navy-soft">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-4">
              <div className="font-display text-xl font-extrabold tracking-tight text-white">
                SY Taxi <span className="text-teal-400">Touring</span>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed max-w-xs">
                {t.footer.tagline}
              </p>
              <div className="flex items-center gap-2 text-sm text-slate-300">
                <MapPin className="h-4 w-4 text-teal-400 shrink-0" />
                <span>{settings.location}</span>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-white mb-4">{t.footer.explore}</h3>
              <ul className="space-y-2.5 text-sm text-slate-300">
                <li><Link to="/airport-transfers" className="hover:text-white transition-colors">{t.nav.airport}</Link></li>
                <li><Link to="/mahe-island-tours" className="hover:text-white transition-colors">{t.nav.tours}</Link></li>
                <li><Link to="/cruise-excursions" className="hover:text-white transition-colors">{t.nav.cruise}</Link></li>
                <li><Link to="/turkish-tours" className="hover:text-white transition-colors">{t.nav.turkish}</Link></li>
                <li><Link to="/luggage-transfer" className="hover:text-white transition-colors">{t.nav.luggage}</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-white mb-4">Company</h3>
              <ul className="space-y-2.5 text-sm text-slate-300">
                <li><Link to="/about-us" className="hover:text-white transition-colors">{t.nav.about}</Link></li>
                <li><Link to="/reviews" className="hover:text-white transition-colors">{t.nav.reviews}</Link></li>
                <li><Link to="/contact" className="hover:text-white transition-colors">{t.nav.contact}</Link></li>
                <li><Link to="/privacy-policy" className="hover:text-white transition-colors">{t.footer.privacy}</Link></li>
                <li><Link to="/terms" className="hover:text-white transition-colors">{t.footer.terms}</Link></li>
                <li><Link to="/admin" className="hover:text-teal-300 transition-colors">{t.footer.admin}</Link></li>
              </ul>
            </div>

            <div className="space-y-3 text-sm text-slate-300">
              <h3 className="text-sm font-semibold text-white mb-4">{t.footer.connect}</h3>
              <a
                href={`mailto:${settings.contact_email}`}
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Mail className="h-4 w-4 text-teal-400 shrink-0" />
                {settings.contact_email}
              </a>
              <a
                href={floatingWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-white transition-colors tabular-nums"
              >
                <MessageCircle className="h-4 w-4 text-teal-400 shrink-0" />
                WhatsApp: {settings.whatsapp_primary}
              </a>
              <a
                href={`tel:${settings.whatsapp_secondary.replace(/\s+/g, '')}`}
                className="flex items-center gap-2 hover:text-white transition-colors tabular-nums"
              >
                <Phone className="h-4 w-4 text-teal-400 shrink-0" />
                {settings.whatsapp_secondary}
              </a>

              <div className="flex items-center gap-3 pt-2">
                <a
                  href={sanitizeUrl(settings.instagram_url)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="SY Taxi Touring Instagram"
                  className="rounded-lg p-2 bg-white/10 hover:bg-teal-500/30 transition-colors"
                >
                  <Instagram className="h-4 w-4" />
                </a>
                <a
                  href={sanitizeUrl(settings.facebook_url)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="SY Taxi Touring Facebook"
                  className="rounded-lg p-2 bg-white/10 hover:bg-teal-500/30 transition-colors"
                >
                  <Facebook className="h-4 w-4" />
                </a>
                <a
                  href={sanitizeUrl(settings.google_business_url)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-slate-300 hover:text-white underline-offset-4 hover:underline"
                >
                  Google
                </a>
                <span aria-hidden="true" className="text-slate-500">·</span>
                <a
                  href={sanitizeUrl(settings.tripadvisor_url)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-slate-300 hover:text-white underline-offset-4 hover:underline"
                >
                  TripAdvisor
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <p>© {new Date().getFullYear()} SY Taxi Touring · www.SYtaxitours.sc · Mahé, SY</p>
            <p>Booking powered by SY Ride</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp CTA — smoothly appears after hero on HomePage to prevent overlapping Quick Booking bar */}
      <AnimatePresence>
        {(scrolled || location.pathname !== '/') && (
          <motion.a
            href={floatingWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with SY Taxi Touring on WhatsApp"
            initial={{ opacity: 0, y: 14, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.94 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-palm px-4 py-3 text-sm font-semibold text-white shadow-lg hover:bg-green-700 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-palm"
          >
            <MessageCircle className="h-5 w-5" />
            <span className="hidden sm:inline">WhatsApp</span>
          </motion.a>
        )}
      </AnimatePresence>

      <SyRideModal />
    </div>
  );
};

import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Calendar, MessageCircle, Smartphone, Users, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { buildSyRideUrl, buildWhatsAppUrl } from '../utils/validation';

export const SyRideModal: React.FC = () => {
  const { syRideModal, closeBooking, settings, locale } = useApp();

  useEffect(() => {
    if (!syRideModal.open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeBooking();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [syRideModal.open, closeBooking]);

  const rideUrl = buildSyRideUrl(
    settings.sy_ride_url,
    syRideModal.service.toLowerCase().replace(/\s+/g, '-'),
    syRideModal.date,
    syRideModal.passengers
  );

  const waMessage =
    locale === 'tr'
      ? `Merhaba SY Taxi Touring. ${syRideModal.service} rezervasyonu yapmak istiyorum.${syRideModal.date ? ` Tarih: ${syRideModal.date}.` : ''}`
      : locale === 'fr'
        ? `Bonjour SY Taxi Touring. Je souhaite réserver : ${syRideModal.service}.${syRideModal.date ? ` Date : ${syRideModal.date}.` : ''}`
        : `Hello SY Taxi Touring. I would like to book ${syRideModal.service}.${syRideModal.date ? ` Date: ${syRideModal.date}.` : ''}${syRideModal.passengers ? ` Passengers: ${syRideModal.passengers}.` : ''}`;

  const waUrl = buildWhatsAppUrl(settings.whatsapp_primary, waMessage);

  return (
    <AnimatePresence>
      {syRideModal.open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy/65 backdrop-blur-xs p-4"
          onClick={closeBooking}
          role="dialog"
          aria-modal="true"
          aria-labelledby="sy-ride-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl bg-white p-6 md:p-8 shadow-2xl border border-slate-200"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-ocean">SY Ride Official Platform</p>
                <h2 id="sy-ride-modal-title" className="mt-1 text-2xl font-bold text-navy tracking-tight">
                  {syRideModal.service}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeBooking}
                aria-label="Close booking dialog"
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-navy transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 rounded-xl bg-sand/70 p-4 border border-sand-border text-sm text-navy/85 space-y-2">
              <div className="flex items-center gap-2">
                <Smartphone className="h-4 w-4 text-ocean shrink-0" />
                <span>Direct booking powered by SY Ride — no third-party commission.</span>
              </div>
              {syRideModal.date && (
                <div className="flex items-center gap-2 tabular-nums">
                  <Calendar className="h-4 w-4 text-ocean shrink-0" />
                  <span>Preferred date: {syRideModal.date}</span>
                </div>
              )}
              {syRideModal.passengers && (
                <div className="flex items-center gap-2 tabular-nums">
                  <Users className="h-4 w-4 text-ocean shrink-0" />
                  <span>Passengers: {syRideModal.passengers}</span>
                </div>
              )}
            </div>

            <div className="mt-6 flex flex-col gap-3">
              <a
                href={rideUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl bg-sun px-5 py-3.5 text-sm font-bold text-navy hover:bg-sun-hover transition-colors"
              >
                Continue to SY Ride
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl bg-ocean px-5 py-3.5 text-sm font-semibold text-white hover:bg-ocean-dark transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                Enquire via WhatsApp
              </a>
            </div>

            <p className="mt-4 text-xs text-slate-500 text-center">
              Questions? Call or WhatsApp {settings.whatsapp_primary} or email {settings.contact_email}.
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

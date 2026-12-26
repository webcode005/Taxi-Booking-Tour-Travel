import React, { useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { api } from '../services/api';
import {
  buildWhatsAppUrl,
  sanitizeUrl,
  validateContactForm,
  type ContactFormInput,
} from '../utils/validation';
import { PageEnter, Reveal } from '../components/MotionPrimitives';
import type { ContactEnquiry } from '../types/api';

const INITIAL: ContactFormInput = {
  name: '',
  email: '',
  phone: '',
  service_required: 'Mahé Island Tour',
  travel_date: '',
  message: '',
};

export const ContactPage: React.FC = () => {
  const { settings, openBooking } = useApp();
  const [form, setForm] = useState<ContactFormInput>(INITIAL);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');
  const [confirmation, setConfirmation] = useState<ContactEnquiry | null>(null);

  const waUrl = buildWhatsAppUrl(
    settings.whatsapp_primary,
    'Hello SY Taxi Touring. I would like information about your transportation and tour services in SY.'
  );
  const waSecondaryUrl = buildWhatsAppUrl(
    settings.whatsapp_secondary,
    'Hello SY Taxi Touring. I would like to enquire about transport in SY.'
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError('');
    const nextErrors = validateContactForm(form);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    setSubmitting(true);
    try {
      const res = await api.submitContactEnquiry(form);
      setConfirmation(res.data);
      setForm(INITIAL);
      setErrors({});
    } catch (err) {
      setServerError(err instanceof Error ? err.message : 'Unable to send message right now.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PageEnter>
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-ocean">Direct Local Contact</p>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-navy">
            Contact SY Taxi Touring
          </h1>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            Reach our Mahé team directly via WhatsApp, email, or the enquiry form below. Fast responses for airport pickups, island tours, Turkish-language guides, and luggage delivery.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Contact Cards */}
          <Reveal className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl bg-sand/60 border border-sand-border p-6 space-y-5 text-sm">
              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-ocean shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-navy">Email</p>
                  <a href={`mailto:${settings.contact_email}`} className="text-slate-700 hover:text-ocean">
                    {settings.contact_email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MessageCircle className="h-5 w-5 text-ocean shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-navy">Primary WhatsApp</p>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-700 hover:text-ocean tabular-nums"
                  >
                    {settings.whatsapp_primary}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-ocean shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-navy">Additional Contact / WhatsApp</p>
                  <a
                    href={waSecondaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-700 hover:text-ocean tabular-nums"
                  >
                    {settings.whatsapp_secondary}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-ocean shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-navy">Base Location</p>
                  <p className="text-slate-700">{settings.location}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{settings.domain}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => openBooking('General Booking')}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-sun px-5 py-3 text-sm font-bold text-navy hover:bg-sun-hover transition-colors"
              >
                Book via SY Ride
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-palm px-5 py-3 text-sm font-semibold text-white hover:bg-green-700 transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Chat
              </a>
            </div>

            <div className="flex items-center gap-4 pt-2 text-sm text-slate-600">
              <a
                href={sanitizeUrl(settings.instagram_url)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-ocean"
              >
                <Instagram className="h-4 w-4" />
                Instagram
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={sanitizeUrl(settings.facebook_url)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-ocean"
              >
                <Facebook className="h-4 w-4" />
                Facebook
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={sanitizeUrl(settings.google_business_url)}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-ocean"
              >
                Google Maps
              </a>
            </div>
          </Reveal>

          {/* Contact Form */}
          <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
            {confirmation ? (
              <div className="py-10 text-center space-y-4">
                <CheckCircle2 className="h-12 w-12 text-palm mx-auto" />
                <h2 className="font-display text-2xl font-bold text-navy">Message Sent</h2>
                <p className="text-sm text-slate-600">
                  Reference:{' '}
                  <span className="font-mono font-semibold text-navy">{confirmation.reference_code}</span>.
                  Thank you — we will reply promptly by email or WhatsApp.
                </p>
                <button
                  type="button"
                  onClick={() => setConfirmation(null)}
                  className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-navy hover:bg-slate-50"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <h2 className="font-display text-2xl font-bold text-navy">Send an Enquiry</h2>
                {serverError && (
                  <div role="alert" className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-800">
                    {serverError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="c-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Name *
                    </label>
                    <input
                      id="c-name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className={`w-full rounded-xl border px-3.5 py-2.5 text-sm focus:outline-none ${
                        errors.name ? 'border-red-500' : 'border-slate-300 focus:border-ocean'
                      }`}
                    />
                    {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="c-email" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Email *
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className={`w-full rounded-xl border px-3.5 py-2.5 text-sm focus:outline-none ${
                        errors.email ? 'border-red-500' : 'border-slate-300 focus:border-ocean'
                      }`}
                    />
                    {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                  </div>
                  <div>
                    <label htmlFor="c-phone" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Telephone / WhatsApp *
                    </label>
                    <input
                      id="c-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className={`w-full rounded-xl border px-3.5 py-2.5 text-sm focus:outline-none ${
                        errors.phone ? 'border-red-500' : 'border-slate-300 focus:border-ocean'
                      }`}
                    />
                    {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
                  </div>
                  <div>
                    <label htmlFor="c-service" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Service required *
                    </label>
                    <select
                      id="c-service"
                      value={form.service_required}
                      onChange={(e) => setForm({ ...form, service_required: e.target.value })}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-ocean focus:outline-none"
                    >
                      <option>Airport Transfer</option>
                      <option>Mahé Island Tour</option>
                      <option>Cruise Shore Excursion</option>
                      <option>Turkish Language Tour</option>
                      <option>Luggage Transfer</option>
                      <option>Private Customised Tour</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="c-date" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Travel date (optional)
                  </label>
                  <input
                    id="c-date"
                    type="date"
                    value={form.travel_date}
                    onChange={(e) => setForm({ ...form, travel_date: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm tabular-nums focus:border-ocean focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="c-msg" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Message *
                  </label>
                  <textarea
                    id="c-msg"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className={`w-full rounded-xl border px-3.5 py-2.5 text-sm focus:outline-none ${
                      errors.message ? 'border-red-500' : 'border-slate-300 focus:border-ocean'
                    }`}
                  />
                  {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-sun px-6 py-3.5 text-sm font-bold text-navy hover:bg-sun-hover disabled:opacity-60 transition-colors"
                >
                  <Send className="h-4 w-4" />
                  {submitting ? 'Sending...' : 'Send Enquiry'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </PageEnter>
  );
};

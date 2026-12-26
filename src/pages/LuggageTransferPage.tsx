import React, { useState } from 'react';
import {
  CheckCircle2,
  Info,
  Luggage,
  MessageCircle,
  Send,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { IMAGES } from '../data/images';
import { api } from '../services/api';
import { buildWhatsAppUrl, validateLuggageForm, type LuggageFormInput } from '../utils/validation';
import { SmartImage } from '../components/SmartImage';
import { PageEnter, Reveal } from '../components/MotionPrimitives';
import type { LuggageEnquiry } from '../types/api';

const TRANSFER_TYPES = [
  { title: 'Airport to Hotel', desc: 'We collect your luggage from an agreed airport meeting point and deliver to your accommodation.' },
  { title: 'Hotel to Airport', desc: 'Scheduled luggage pickup from your hotel lobby with timely transport to SY International Airport.' },
  { title: 'Hotel to Hotel', desc: 'Changing resorts? Enjoy the island hands-free while we transfer your bags between hotels.' },
  { title: 'Hotel to Villa or Guesthouse', desc: 'Convenient door-to-door luggage transport across accommodations anywhere on Mahé.' },
  { title: 'Ferry Terminal Transfers', desc: 'Seamless luggage collection and drop-off at agreed ferry terminal locations.' },
  { title: 'Customised Luggage Transfers', desc: 'Tailored arrangements for groups, oversized items, or multi-stop schedules.' },
];

const HOW_IT_WORKS = [
  'Contact SY Taxi Touring or submit the luggage transfer enquiry form below.',
  'Provide exact collection and delivery addresses.',
  'Specify the number, type, and approximate size of luggage items.',
  'Confirm collection/delivery times and quoted price before acceptance.',
  'Our team handles secure identification, collection, and confirmed delivery.',
];

const OPERATIONAL_NOTES = [
  'Transfers must be arranged and confirmed in advance.',
  'Luggage size and quantity must be accurately disclosed.',
  'Collection and delivery time windows must be agreed ahead of pickup.',
  'Any fragile or special handling requirements must be communicated.',
  'Pricing is confirmed clearly before the service is accepted.',
  'Proper luggage tagging and delivery confirmation are completed at handover.',
];

const EMPTY_FORM: LuggageFormInput = {
  customer_name: '',
  email: '',
  phone: '',
  transfer_type: 'Airport to Hotel',
  collection_location: '',
  delivery_location: '',
  collection_at: '',
  delivery_at: '',
  suitcase_count: 2,
  luggage_details: '',
  special_instructions: '',
  additional_contact: '',
};

export const LuggageTransferPage: React.FC = () => {
  const { settings } = useApp();
  const [form, setForm] = useState<LuggageFormInput>(EMPTY_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');
  const [confirmation, setConfirmation] = useState<LuggageEnquiry | null>(null);

  const handleChange = (field: keyof LuggageFormInput, value: string | number) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError('');
    const validationErrors = validateLuggageForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    try {
      const res = await api.submitLuggageEnquiry(form);
      setConfirmation(res.data);
      setForm(EMPTY_FORM);
      setErrors({});
    } catch (err) {
      setServerError(err instanceof Error ? err.message : 'Unable to send enquiry. Please try WhatsApp.');
    } finally {
      setSubmitting(false);
    }
  };

  const waUrl = buildWhatsAppUrl(
    settings.whatsapp_primary,
    confirmation
      ? `Hello SY Taxi Touring. I just submitted luggage enquiry ${confirmation.reference_code} (${confirmation.collection_location} to ${confirmation.delivery_location}).`
      : 'Hello SY Taxi Touring. I would like to arrange a luggage collection and transfer service in SY.'
  );

  return (
    <PageEnter>
      {/* Hero */}
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-teal-300">
              <Luggage className="h-4 w-4" />
              <span>Let us take care of your luggage while you enjoy your holiday</span>
            </div>
            <h1 className="mt-3 font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-balance">
              Travel Light. Enjoy SY.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed">
              Arriving early, checking out late, switching hotels, or catching an island ferry? Our reliable luggage collection and delivery service keeps your day completely effortless.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#luggage-enquiry-form"
                className="inline-flex items-center gap-2 rounded-xl bg-sun px-6 py-3.5 text-sm font-bold text-navy hover:bg-sun-hover transition-colors"
              >
                Request Luggage Transfer
              </a>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-5 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Us
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 overflow-hidden rounded-2xl aspect-[4/3]">
            <SmartImage
              src={IMAGES.luggageTransfer}
              alt="Neatly arranged travel suitcases awaiting concierge transfer in SY"
              eager
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Services Offered */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <Reveal className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold text-navy">Luggage Services Offered</h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600">{settings.luggage_pricing_note}</p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
          {TRANSFER_TYPES.map((t, i) => (
            <Reveal key={t.title} delay={i * 0.04} className="pt-5 border-t border-slate-200">
              <span className="font-mono text-xs text-ocean tabular-nums">0{i + 1}</span>
              <h3 className="mt-1 font-display text-lg font-bold text-navy">{t.title}</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{t.desc}</p>
            </Reveal>
          ))}
        </div>

        {/* How it works + Form */}
        <div id="luggage-enquiry-form" className="mt-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start scroll-mt-24">
          <Reveal className="lg:col-span-5 space-y-8">
            <div>
              <h2 className="font-display text-2xl font-bold text-navy">How It Works</h2>
              <ol className="mt-5 space-y-4">
                {HOW_IT_WORKS.map((step, i) => (
                  <li key={step} className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed">
                    <span className="font-mono text-xs font-semibold text-ocean pt-0.5 tabular-nums">
                      0{i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-2xl bg-sand/70 border border-sand-border p-6">
              <div className="flex items-center gap-2 font-display text-base font-bold text-navy">
                <Info className="h-4 w-4 text-ocean" />
                <span>Important Operational Requirements</span>
              </div>
              <ul className="mt-4 space-y-2.5 text-xs sm:text-sm text-slate-700">
                {OPERATIONAL_NOTES.map((note) => (
                  <li key={note} className="flex items-start gap-2">
                    <span className="text-ocean font-bold">·</span>
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
            {confirmation ? (
              <div className="py-8 text-center space-y-4">
                <CheckCircle2 className="h-12 w-12 text-palm mx-auto" />
                <h3 className="font-display text-2xl font-bold text-navy">
                  Luggage Transfer Request Received
                </h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Reference code:{' '}
                  <span className="font-mono font-semibold text-navy">{confirmation.reference_code}</span>.
                  Our team will review your schedule and confirm pricing before pickup.
                </p>
                <div className="pt-4 flex flex-wrap justify-center gap-3">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-palm px-5 py-3 text-sm font-semibold text-white hover:bg-green-700 transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Confirm Faster on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => setConfirmation(null)}
                    className="rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-navy hover:bg-slate-50"
                  >
                    Submit Another Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div>
                  <h2 className="font-display text-2xl font-bold text-navy">
                    Luggage Transfer Enquiry Form
                  </h2>
                  <p className="mt-1 text-sm text-slate-600">
                    Share your collection and delivery details for a confirmed quote.
                  </p>
                </div>

                {serverError && (
                  <div role="alert" className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-800">
                    {serverError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field
                    id="lug-name"
                    label="Customer name *"
                    value={form.customer_name}
                    onChange={(v) => handleChange('customer_name', v)}
                    error={errors.customer_name}
                    placeholder="Your full name"
                  />
                  <Field
                    id="lug-email"
                    label="Email address *"
                    type="email"
                    value={form.email}
                    onChange={(v) => handleChange('email', v)}
                    error={errors.email}
                    placeholder="you@example.com"
                  />
                  <Field
                    id="lug-phone"
                    label="WhatsApp / telephone *"
                    type="tel"
                    value={form.phone}
                    onChange={(v) => handleChange('phone', v)}
                    error={errors.phone}
                    placeholder="+248 ..."
                  />
                  <div>
                    <label htmlFor="lug-type" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Transfer type *
                    </label>
                    <select
                      id="lug-type"
                      value={form.transfer_type}
                      onChange={(e) => handleChange('transfer_type', e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-navy focus:border-ocean focus:outline-none"
                    >
                      {TRANSFER_TYPES.map((t) => (
                        <option key={t.title} value={t.title}>{t.title}</option>
                      ))}
                    </select>
                  </div>
                  <Field
                    id="lug-from"
                    label="Collection location *"
                    value={form.collection_location}
                    onChange={(v) => handleChange('collection_location', v)}
                    error={errors.collection_location}
                    placeholder="Airport, hotel, villa or port"
                  />
                  <Field
                    id="lug-to"
                    label="Delivery location *"
                    value={form.delivery_location}
                    onChange={(v) => handleChange('delivery_location', v)}
                    error={errors.delivery_location}
                    placeholder="Hotel, villa, airport or ferry"
                  />
                  <Field
                    id="lug-col-at"
                    label="Collection date & time *"
                    type="datetime-local"
                    value={form.collection_at}
                    onChange={(v) => handleChange('collection_at', v)}
                    error={errors.collection_at}
                  />
                  <Field
                    id="lug-del-at"
                    label="Delivery date & time *"
                    type="datetime-local"
                    value={form.delivery_at}
                    onChange={(v) => handleChange('delivery_at', v)}
                    error={errors.delivery_at}
                  />
                  <Field
                    id="lug-count"
                    label="Number of suitcases *"
                    type="number"
                    value={String(form.suitcase_count)}
                    onChange={(v) => handleChange('suitcase_count', Number(v))}
                    error={errors.suitcase_count}
                    min={1}
                    max={50}
                  />
                  <Field
                    id="lug-details"
                    label="Type & approximate size *"
                    value={form.luggage_details}
                    onChange={(v) => handleChange('luggage_details', v)}
                    error={errors.luggage_details}
                    placeholder="e.g. 2 large cases, 1 cabin bag"
                  />
                </div>

                <Field
                  id="lug-extra"
                  label="Additional contact details (optional)"
                  value={form.additional_contact}
                  onChange={(v) => handleChange('additional_contact', v)}
                  placeholder="Hotel booking name, flight number, or secondary phone"
                />

                <div>
                  <label htmlFor="lug-notes" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Special instructions (optional)
                  </label>
                  <textarea
                    id="lug-notes"
                    rows={3}
                    value={form.special_instructions}
                    onChange={(e) => handleChange('special_instructions', e.target.value)}
                    placeholder="Fragile items, child seats, gate access instructions..."
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-navy focus:border-ocean focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-sun px-6 py-3.5 text-sm font-bold text-navy hover:bg-sun-hover disabled:opacity-60 transition-colors"
                >
                  <Send className="h-4 w-4" />
                  {submitting ? 'Submitting Request...' : 'Request Luggage Transfer'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </PageEnter>
  );
};

interface FieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (val: string) => void;
  type?: string;
  error?: string;
  placeholder?: string;
  min?: number;
  max?: number;
}

const Field: React.FC<FieldProps> = ({
  id,
  label,
  value,
  onChange,
  type = 'text',
  error,
  placeholder,
  min,
  max,
}) => (
  <div>
    <label htmlFor={id} className="block text-xs font-semibold text-slate-700 mb-1.5">
      {label}
    </label>
    <input
      id={id}
      type={type}
      value={value}
      min={min}
      max={max}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      aria-invalid={Boolean(error)}
      className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-navy focus:outline-none ${
        error ? 'border-red-500 bg-red-50/40' : 'border-slate-300 focus:border-ocean'
      }`}
    />
    {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
  </div>
);

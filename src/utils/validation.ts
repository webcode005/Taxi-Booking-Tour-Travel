export function sanitizeUrl(rawUrl: string | undefined | null, fallback = '#'): string {
  if (!rawUrl || typeof rawUrl !== 'string') return fallback;
  const trimmed = rawUrl.trim();
  if (!trimmed) return fallback;
  if (trimmed.startsWith('/')) return trimmed;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:' || parsed.protocol === 'mailto:' || parsed.protocol === 'tel:') {
      return trimmed;
    }
    return fallback;
  } catch {
    return fallback;
  }
}

export function buildWhatsAppUrl(phoneRaw: string, message: string): string {
  const digits = (phoneRaw || '').replace(/[^\d]/g, '');
  const safeDigits = digits.length >= 7 ? digits : '2482586620';
  return `https://wa.me/${safeDigits}?text=${encodeURIComponent(message)}`;
}

export function buildSyRideUrl(
  baseUrl: string,
  serviceType: string,
  date?: string,
  passengers?: number
): string {
  const safeBase = sanitizeUrl(baseUrl, 'https://www.sytaxitours.sc');
  try {
    const url = new URL(safeBase);
    url.searchParams.set('service', serviceType);
    if (date) url.searchParams.set('date', date);
    if (passengers && passengers > 0) url.searchParams.set('passengers', String(passengers));
    return url.toString();
  } catch {
    return safeBase;
  }
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

export function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/[^\d]/g, '');
  return digits.length >= 7 && digits.length <= 16;
}

export interface LuggageFormInput {
  customer_name: string;
  email: string;
  phone: string;
  transfer_type: string;
  collection_location: string;
  delivery_location: string;
  collection_at: string;
  delivery_at: string;
  suitcase_count: number;
  luggage_details: string;
  special_instructions: string;
  additional_contact: string;
}

export function validateLuggageForm(data: LuggageFormInput): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!data.customer_name.trim() || data.customer_name.trim().length < 2) {
    errors.customer_name = 'Please enter your full name.';
  }
  if (!isValidEmail(data.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!isValidPhone(data.phone)) {
    errors.phone = 'Please enter a valid WhatsApp or phone number.';
  }
  if (!data.collection_location.trim()) {
    errors.collection_location = 'Collection location is required.';
  }
  if (!data.delivery_location.trim()) {
    errors.delivery_location = 'Delivery location is required.';
  }
  if (!data.collection_at) {
    errors.collection_at = 'Collection date and time are required.';
  }
  if (!data.delivery_at) {
    errors.delivery_at = 'Delivery date and time are required.';
  }
  if (data.collection_at && data.delivery_at) {
    const start = new Date(data.collection_at).getTime();
    const end = new Date(data.delivery_at).getTime();
    if (!Number.isNaN(start) && !Number.isNaN(end) && end < start) {
      errors.delivery_at = 'Delivery time must be after collection time.';
    }
  }
  if (!Number.isInteger(data.suitcase_count) || data.suitcase_count < 1 || data.suitcase_count > 50) {
    errors.suitcase_count = 'Enter between 1 and 50 suitcases.';
  }
  if (!data.luggage_details.trim()) {
    errors.luggage_details = 'Describe suitcase sizes and types.';
  }
  return errors;
}

export interface ContactFormInput {
  name: string;
  email: string;
  phone: string;
  service_required: string;
  travel_date: string;
  message: string;
}

export function validateContactForm(data: ContactFormInput): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!data.name.trim() || data.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }
  if (!isValidEmail(data.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!isValidPhone(data.phone)) {
    errors.phone = 'Please enter a valid phone or WhatsApp number.';
  }
  if (!data.service_required.trim()) {
    errors.service_required = 'Please select a service.';
  }
  if (!data.message.trim() || data.message.trim().length < 10) {
    errors.message = 'Please share at least 10 characters about your trip.';
  }
  return errors;
}

export function getLocalizedField<T extends object>(
  item: T,
  field: string,
  locale: 'en' | 'fr' | 'tr'
): string {
  const record = item as Record<string, unknown>;
  const localized = record[`${field}_${locale}`];
  if (typeof localized === 'string' && localized.trim()) return localized;
  const fallback = record[`${field}_en`];
  return typeof fallback === 'string' ? fallback : '';
}

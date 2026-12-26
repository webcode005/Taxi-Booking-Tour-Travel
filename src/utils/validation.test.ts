import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildSyRideUrl,
  buildWhatsAppUrl,
  sanitizeUrl,
  validateContactForm,
  validateLuggageForm,
  getLocalizedField,
} from './validation';

test('sanitizeUrl rejects javascript and data protocols', () => {
  assert.equal(sanitizeUrl('javascript:alert(1)', '/safe'), '/safe');
  assert.equal(sanitizeUrl('data:text/html,<h1>x</h1>', '/safe'), '/safe');
  assert.equal(sanitizeUrl('https://www.sytaxitours.sc'), 'https://www.sytaxitours.sc');
  assert.equal(sanitizeUrl('/mahe-island-tours'), '/mahe-island-tours');
});

test('buildWhatsAppUrl formats digits and encodes message', () => {
  const url = buildWhatsAppUrl('+248 258-6620', 'Hello SY Taxi Touring.');
  assert.equal(
    url,
    'https://wa.me/2482586620?text=Hello%20SY%20Taxi%20Touring.'
  );
});

test('buildSyRideUrl attaches service, date, and passenger parameters', () => {
  const url = buildSyRideUrl('https://www.sytaxitours.sc/sy-ride', 'airport-transfers', '2026-12-28', 4);
  assert.match(url, /service=airport-transfers/);
  assert.match(url, /date=2026-12-28/);
  assert.match(url, /passengers=4/);
});

test('validateLuggageForm catches missing fields and inverted schedule', () => {
  const emptyErrors = validateLuggageForm({
    customer_name: '',
    email: 'invalid',
    phone: '12',
    transfer_type: 'Airport to Hotel',
    collection_location: '',
    delivery_location: '',
    collection_at: '2026-12-28T14:00',
    delivery_at: '2026-12-28T10:00',
    suitcase_count: 0,
    luggage_details: '',
    special_instructions: '',
    additional_contact: '',
  });
  assert.ok(emptyErrors.customer_name);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.phone);
  assert.ok(emptyErrors.delivery_at);
  assert.ok(emptyErrors.suitcase_count);

  const validErrors = validateLuggageForm({
    customer_name: 'Elena Moreau',
    email: 'elena@example.com',
    phone: '+248 2586620',
    transfer_type: 'Airport to Hotel',
    collection_location: 'SY International Airport',
    delivery_location: 'Beau Vallon Resort',
    collection_at: '2026-12-28T10:00',
    delivery_at: '2026-12-28T13:30',
    suitcase_count: 3,
    luggage_details: '2 large hard-shell, 1 carry-on',
    special_instructions: 'Fragile camera gear',
    additional_contact: '',
  });
  assert.equal(Object.keys(validErrors).length, 0);
});

test('validateContactForm validates message length and email', () => {
  const err = validateContactForm({
    name: 'A',
    email: 'nope',
    phone: '+2482586620',
    service_required: 'Island Tours',
    travel_date: '2027-01-04',
    message: 'Hi',
  });
  assert.ok(err.name);
  assert.ok(err.email);
  assert.ok(err.message);
});

test('getLocalizedField falls back to English when locale field empty', () => {
  const sample = { title_en: 'Mahé Tour', title_fr: 'Tour de Mahé', title_tr: '' };
  assert.equal(getLocalizedField(sample, 'title', 'fr'), 'Tour de Mahé');
  assert.equal(getLocalizedField(sample, 'title', 'tr'), 'Mahé Tour');
});

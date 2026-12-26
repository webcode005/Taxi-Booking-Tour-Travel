import React from 'react';
import { PageEnter } from '../components/MotionPrimitives';

export const LegalPage: React.FC<{ type: 'privacy' | 'terms' }> = ({ type }) => {
  const isPrivacy = type === 'privacy';

  return (
    <PageEnter>
      <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24 prose prose-slate">
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-navy">
          {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
        </h1>
        <p className="mt-4 text-sm text-slate-600 leading-relaxed">
          Last updated: {new Date().getFullYear()} · SY Taxi Touring (www.SYtaxitours.sc, Mahé, SY)
        </p>

        {isPrivacy ? (
          <div className="mt-8 space-y-6 text-sm text-slate-700 leading-relaxed">
            <section>
              <h2 className="font-display text-lg font-bold text-navy">1. Information We Collect</h2>
              <p className="mt-2">
                When you submit a contact or luggage transfer enquiry, we collect only the details needed to coordinate your transport: your name, email address, phone or WhatsApp number, pickup and delivery locations, preferred dates, and luggage details.
              </p>
            </section>
            <section>
              <h2 className="font-display text-lg font-bold text-navy">2. How We Use Information</h2>
              <p className="mt-2">
                Enquiry data is used exclusively to confirm bookings, issue quotations, coordinate drivers, and reply to customer questions. We never sell or rent visitor contact details to third parties.
              </p>
            </section>
            <section>
              <h2 className="font-display text-lg font-bold text-navy">3. Third-Party Links</h2>
              <p className="mt-2">
                Our website links directly to SY Ride, WhatsApp, Instagram, Facebook, Google Business Profile, and TripAdvisor. Interactions on those platforms are governed by their respective privacy policies.
              </p>
            </section>
            <section>
              <h2 className="font-display text-lg font-bold text-navy">4. Contact</h2>
              <p className="mt-2">
                To request updates or deletion of your enquiry information, email info@SYtaxitours.sc.
              </p>
            </section>
          </div>
        ) : (
          <div className="mt-8 space-y-6 text-sm text-slate-700 leading-relaxed">
            <section>
              <h2 className="font-display text-lg font-bold text-navy">1. Bookings & Availability</h2>
              <p className="mt-2">
                Direct taxi and tour bookings are completed through SY Ride or confirmed in writing via WhatsApp or email. All excursions remain subject to vehicle availability and weather/access conditions.
              </p>
            </section>
            <section>
              <h2 className="font-display text-lg font-bold text-navy">2. Cruise Ship Excursions</h2>
              <p className="mt-2">
                Cruise passengers agree upon pickup and return times prior to departure from Port Victoria to ensure a safe buffer ahead of vessel all-aboard deadlines.
              </p>
            </section>
            <section>
              <h2 className="font-display text-lg font-bold text-navy">3. Luggage Transfers</h2>
              <p className="mt-2">
                Luggage quantity, size, and fragile/special handling instructions must be declared in advance. Pricing is confirmed before collection takes place.
              </p>
            </section>
            <section>
              <h2 className="font-display text-lg font-bold text-navy">4. Ownership & Inquiries</h2>
              <p className="mt-2">
                All branding, content, and domain assets belong to SY Taxi Touring. Questions may be directed to info@SYtaxitours.sc.
              </p>
            </section>
          </div>
        )}
      </article>
    </PageEnter>
  );
};

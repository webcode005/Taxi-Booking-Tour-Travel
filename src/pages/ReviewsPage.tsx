import React, { useState } from 'react';
import { CheckCircle2, ExternalLink, Send, ShieldCheck, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { api } from '../services/api';
import { sanitizeUrl } from '../utils/validation';
import { PageEnter, Reveal } from '../components/MotionPrimitives';

export const ReviewsPage: React.FC = () => {
  const { reviews, settings } = useApp();
  const [authorName, setAuthorName] = useState('');
  const [originCountry, setOriginCountry] = useState('');
  const [serviceUsed, setServiceUsed] = useState('Mahé Island Tour');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (authorName.trim().length < 2 || comment.trim().length < 10) {
      setError('Please enter your name and share at least 10 characters about your trip.');
      return;
    }
    setSubmitting(true);
    try {
      await api.submitReview({
        author_name: authorName.trim(),
        origin_country: originCountry.trim(),
        source: 'direct',
        rating,
        comment: comment.trim(),
        service_used: serviceUsed,
      });
      setSubmitted(true);
      setAuthorName('');
      setOriginCountry('');
      setComment('');
      setRating(5);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not submit review right now.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PageEnter>
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-ocean">
            <ShieldCheck className="h-4 w-4" />
            <span>Authentic Feedback Policy</span>
          </div>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-navy text-balance">
            Reviews & Testimonials
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            We never fabricate reviews or ratings. Read genuine traveller feedback directly on our official external profiles, or submit your own experience below for owner verification.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={sanitizeUrl(settings.google_business_url)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-navy px-5 py-3 text-sm font-semibold text-white hover:bg-navy-soft transition-colors"
            >
              View Google Reviews
              <ExternalLink className="h-4 w-4" />
            </a>
            <a
              href={sanitizeUrl(settings.tripadvisor_url)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-navy hover:border-ocean transition-colors"
            >
              View on TripAdvisor
              <ExternalLink className="h-4 w-4 text-ocean" />
            </a>
          </div>
        </div>

        {/* Published Testimonials */}
        <div className="mt-16">
          {reviews.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {reviews.map((rev) => (
                <Reveal key={rev.id}>
                  <article className="h-full rounded-2xl border border-slate-200 bg-white p-6 flex flex-col">
                    <div className="flex items-center gap-1 text-sun-hover" aria-label={`${rev.rating} out of 5 stars`}>
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <p className="mt-4 text-sm text-slate-700 leading-relaxed flex-1">“{rev.comment}”</p>
                    <div className="mt-5 pt-4 border-t border-slate-100 text-xs text-slate-500">
                      <span className="font-semibold text-navy">{rev.author_name}</span>
                      {rev.origin_country && (
                        <>
                          <span aria-hidden="true"> · </span>
                          <span>{rev.origin_country}</span>
                        </>
                      )}
                      {rev.service_used && (
                        <>
                          <span aria-hidden="true"> · </span>
                          <span>{rev.service_used}</span>
                        </>
                      )}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl bg-sand/55 border border-sand-border p-8 text-sm text-slate-700">
              No direct website testimonials have been published yet. Verified reviews added or approved by the business owner appear here automatically.
            </div>
          )}
        </div>

        {/* Guest Review Submission Form */}
        <Reveal className="mt-16 max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          {submitted ? (
            <div className="py-6 text-center space-y-3">
              <CheckCircle2 className="h-10 w-10 text-palm mx-auto" />
              <h2 className="font-display text-xl font-bold text-navy">Thank You for Your Review</h2>
              <p className="text-sm text-slate-600">
                Your genuine feedback has been saved and will appear on this page once verified by the SY Taxi Touring team.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="text-sm font-semibold text-ocean hover:underline"
              >
                Write another review
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <h2 className="font-display text-2xl font-bold text-navy">Share Your Experience</h2>
                <p className="mt-1 text-sm text-slate-600">
                  Travelled with us in SY? Leave an honest note about your driver or tour.
                </p>
              </div>
              {error && (
                <div role="alert" className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-800">
                  {error}
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="rev-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Your name *
                  </label>
                  <input
                    id="rev-name"
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-ocean focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="rev-country" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Country (optional)
                  </label>
                  <input
                    id="rev-country"
                    value={originCountry}
                    onChange={(e) => setOriginCountry(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-ocean focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="rev-service" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Service used
                  </label>
                  <select
                    id="rev-service"
                    value={serviceUsed}
                    onChange={(e) => setServiceUsed(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-ocean focus:outline-none"
                  >
                    <option>Airport Transfer</option>
                    <option>Mahé Island Tour</option>
                    <option>Cruise Shore Excursion</option>
                    <option>Turkish Language Tour</option>
                    <option>Luggage Transfer</option>
                  </select>
                </div>
                <div>
                  <span className="block text-xs font-semibold text-slate-700 mb-1.5">Rating</span>
                  <div className="flex items-center gap-1 pt-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        aria-label={`Rate ${star} stars`}
                        onClick={() => setRating(star)}
                        className="p-1"
                      >
                        <Star
                          className={`h-6 w-6 ${
                            star <= rating ? 'fill-sun-hover text-sun-hover' : 'text-slate-300'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="rev-comment" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Your review *
                </label>
                <textarea
                  id="rev-comment"
                  rows={4}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-ocean focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 rounded-xl bg-ocean px-6 py-3 text-sm font-semibold text-white hover:bg-ocean-dark disabled:opacity-60 transition-colors"
              >
                <Send className="h-4 w-4" />
                {submitting ? 'Submitting...' : 'Submit Feedback'}
              </button>
            </form>
          )}
        </Reveal>
      </section>
    </PageEnter>
  );
};

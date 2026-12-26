import React, { useCallback, useEffect, useState } from 'react';
import {
  Check,
  Inbox,
  Instagram,
  LogOut,
  Plus,
  Settings as SettingsIcon,
  ShieldCheck,
  Star,
  Trash2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { api } from '../services/api';
import type { AdminDashboardPayload, SiteSettings, TourCategory } from '../types/api';
import { PageEnter } from '../components/MotionPrimitives';

type Tab = 'enquiries' | 'tours' | 'reviews' | 'instagram' | 'settings';

export const AdminPage: React.FC = () => {
  const { adminToken, setAdminToken, refreshData } = useApp();
  const [setupRequired, setSetupRequired] = useState<boolean | null>(null);
  const [usesEnvPasscode, setUsesEnvPasscode] = useState(false);

  // Auth form
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  // Dashboard state
  const [tab, setTab] = useState<Tab>('enquiries');
  const [dashboard, setDashboard] = useState<AdminDashboardPayload | null>(null);
  const [statusMsg, setStatusMsg] = useState('');

  // New Tour form
  const [tourTitle, setTourTitle] = useState('');
  const [tourTitleTr, setTourTitleTr] = useState('');
  const [tourCategory, setTourCategory] = useState<TourCategory>('mahe-island');
  const [tourDuration, setTourDuration] = useState('4 Hours');
  const [tourPrice, setTourPrice] = useState('');
  const [tourDesc, setTourDesc] = useState('');

  // New Instagram post form
  const [igCaptionTr, setIgCaptionTr] = useState('');
  const [igCaptionEn, setIgCaptionEn] = useState('');
  const [igType, setIgType] = useState<'photo' | 'reel'>('reel');
  const [igLink, setIgLink] = useState('https://www.instagram.com/sytaxitours.tr/');

  // Settings editor
  const [settingsDraft, setSettingsDraft] = useState<Partial<SiteSettings>>({});

  const flash = (msg: string) => {
    setStatusMsg(msg);
    window.setTimeout(() => setStatusMsg(''), 3000);
  };

  useEffect(() => {
    api
      .adminStatus()
      .then((res) => {
        setSetupRequired(res.setup_required);
        setUsesEnvPasscode(Boolean(res.uses_env_passcode));
      })
      .catch(() => setSetupRequired(false));
  }, []);

  const loadDashboard = useCallback(
    async (token: string) => {
      try {
        const data = await api.adminDashboard(token);
        setDashboard(data);
        setSettingsDraft(data.settings);
      } catch {
        setAdminToken(null);
      }
    },
    [setAdminToken]
  );

  useEffect(() => {
    if (adminToken) {
      void loadDashboard(adminToken);
    }
  }, [adminToken, loadDashboard]);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    try {
      const res = setupRequired
        ? await api.adminSetup({ name, email, password })
        : await api.adminLogin({ email, password });
      setAdminToken(res.token);
      setSetupRequired(false);
      setPassword('');
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Authentication failed.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    if (adminToken) {
      await api.adminLogout(adminToken).catch(() => {});
    }
    setAdminToken(null);
    setDashboard(null);
  };

  const handleCreateTour = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminToken || !tourTitle.trim() || !tourDesc.trim()) return;
    await api.adminCreateTour(adminToken, {
      category: tourCategory,
      title_en: tourTitle.trim(),
      title_fr: tourTitle.trim(),
      title_tr: tourTitleTr.trim() || tourTitle.trim(),
      description_en: tourDesc.trim(),
      description_fr: tourDesc.trim(),
      description_tr: tourDesc.trim(),
      duration: tourDuration.trim() || '4 Hours',
      price_eur: tourPrice ? Number(tourPrice) : null,
      price_label: tourPrice ? `€${tourPrice}` : 'Quote via SY Ride',
    });
    setTourTitle('');
    setTourTitleTr('');
    setTourPrice('');
    setTourDesc('');
    await loadDashboard(adminToken);
    await refreshData();
    flash('Tour added and published live.');
  };

  const handleDeleteTour = async (id: number) => {
    if (!adminToken) return;
    await api.adminDeleteTour(adminToken, id);
    await loadDashboard(adminToken);
    await refreshData();
    flash('Tour removed.');
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminToken) return;
    await api.adminUpdateSettings(adminToken, settingsDraft);
    await loadDashboard(adminToken);
    await refreshData();
    flash('Website settings saved.');
  };

  const handleAddInstagram = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminToken || !igCaptionTr.trim()) return;
    await api.adminCreateInstagramPost(adminToken, {
      caption_tr: igCaptionTr.trim(),
      caption_en: igCaptionEn.trim() || igCaptionTr.trim(),
      media_type: igType,
      permalink: igLink.trim(),
    });
    setIgCaptionTr('');
    setIgCaptionEn('');
    await loadDashboard(adminToken);
    await refreshData();
    flash('Instagram item added.');
  };

  if (!adminToken) {
    return (
      <PageEnter className="mx-auto max-w-md px-4 py-20">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-semibold text-ocean">
            <ShieldCheck className="h-4 w-4" />
            <span>Owner Administration</span>
          </div>
          <h1 className="mt-2 font-display text-2xl font-bold text-navy">
            {setupRequired ? 'Claim Owner Account' : 'Owner Sign In'}
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            {setupRequired
              ? 'First-run setup: create your password to manage tours, enquiries, reviews, SY Ride links, and Turkish content.'
              : 'Sign in to manage SY Taxi Touring content and incoming customer enquiries.'}
          </p>

          {authError && (
            <div role="alert" className="mt-4 rounded-xl bg-red-50 border border-red-200 px-4 py-2.5 text-xs text-red-800">
              {authError}
            </div>
          )}

          <form onSubmit={handleAuthSubmit} className="mt-6 space-y-4">
            {setupRequired && (
              <div>
                <label htmlFor="adm-name" className="block text-xs font-semibold text-slate-700 mb-1">
                  Owner Name
                </label>
                <input
                  id="adm-name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-ocean focus:outline-none"
                />
              </div>
            )}

            {!usesEnvPasscode && (
              <div>
                <label htmlFor="adm-email" className="block text-xs font-semibold text-slate-700 mb-1">
                  Email Address
                </label>
                <input
                  id="adm-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-ocean focus:outline-none"
                />
              </div>
            )}

            <div>
              <label htmlFor="adm-pass" className="block text-xs font-semibold text-slate-700 mb-1">
                {usesEnvPasscode ? 'Admin Passcode' : setupRequired ? 'Create Password (8+ chars)' : 'Password'}
              </label>
              <input
                id="adm-pass"
                type="password"
                required
                minLength={usesEnvPasscode ? 1 : 8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-ocean focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={authLoading || setupRequired === null}
              className="w-full rounded-xl bg-navy py-3 text-sm font-semibold text-white hover:bg-navy-soft disabled:opacity-60 transition-colors"
            >
              {authLoading ? 'Please wait...' : setupRequired ? 'Create Owner Account' : 'Sign In'}
            </button>
          </form>
        </div>
      </PageEnter>
    );
  }

  return (
    <PageEnter className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <h1 className="font-display text-3xl font-bold text-navy">Owner Admin Dashboard</h1>
          <p className="text-sm text-slate-600 mt-1">
            Manage tours, pricing, luggage & contact enquiries, genuine reviews, SY Ride, and Instagram content.
          </p>
        </div>
        <div className="flex items-center gap-3">
          {statusMsg && (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-palm">
              <Check className="h-4 w-4" />
              {statusMsg}
            </span>
          )}
          <button
            type="button"
            onClick={() => void handleLogout()}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-navy hover:bg-slate-50"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </button>
        </div>
      </div>

      {/* Summary Counts */}
      {dashboard && (
        <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard label="Published Tours" value={dashboard.counts.tours} />
          <StatCard label="New Luggage Requests" value={dashboard.counts.luggage_new} />
          <StatCard label="New Contact Enquiries" value={dashboard.counts.contact_new} />
          <StatCard label="Pending Reviews" value={dashboard.counts.reviews_pending} />
        </div>
      )}

      {/* Tabs */}
      <div className="mt-8 flex flex-wrap gap-2 border-b border-slate-200 pb-3" role="tablist">
        {[
          { id: 'enquiries' as Tab, label: 'Enquiries', icon: Inbox },
          { id: 'tours' as Tab, label: 'Tours & Pricing', icon: Plus },
          { id: 'reviews' as Tab, label: 'Reviews', icon: Star },
          { id: 'instagram' as Tab, label: 'Instagram', icon: Instagram },
          { id: 'settings' as Tab, label: 'Site Settings', icon: SettingsIcon },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={tab === item.id}
              onClick={() => setTab(item.id)}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                tab === item.id ? 'bg-navy text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </button>
          );
        })}
      </div>

      {!dashboard ? (
        <p className="py-12 text-sm text-slate-500">Loading dashboard data...</p>
      ) : (
        <div className="mt-8">
          {/* Enquiries Tab */}
          {tab === 'enquiries' && (
            <div className="space-y-10">
              <div>
                <h2 className="font-display text-xl font-bold text-navy mb-4">Luggage Transfer Enquiries</h2>
                {dashboard.luggage_enquiries.length === 0 ? (
                  <p className="text-sm text-slate-500">No luggage transfer enquiries received yet.</p>
                ) : (
                  <div className="overflow-x-auto border border-slate-200 rounded-xl">
                    <table className="w-full text-sm text-left">
                      <thead className="bg-slate-50 text-xs text-slate-600 border-b border-slate-200">
                        <tr>
                          <th className="px-4 py-3 font-semibold">Ref</th>
                          <th className="px-4 py-3 font-semibold">Guest</th>
                          <th className="px-4 py-3 font-semibold">Route</th>
                          <th className="px-4 py-3 font-semibold">Bags</th>
                          <th className="px-4 py-3 font-semibold">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {dashboard.luggage_enquiries.map((e) => (
                          <tr key={e.id}>
                            <td className="px-4 py-3 font-mono text-xs tabular-nums">{e.reference_code}</td>
                            <td className="px-4 py-3">
                              <div className="font-medium text-navy">{e.customer_name}</div>
                              <div className="text-xs text-slate-500">{e.phone} · {e.email}</div>
                            </td>
                            <td className="px-4 py-3 text-slate-700">
                              {e.collection_location} → {e.delivery_location}
                              <div className="text-xs text-slate-500">{e.transfer_type}</div>
                            </td>
                            <td className="px-4 py-3 tabular-nums">{e.suitcase_count}</td>
                            <td className="px-4 py-3">
                              <select
                                aria-label={`Status for ${e.reference_code}`}
                                value={e.status}
                                onChange={async (ev) => {
                                  await api.adminUpdateLuggage(adminToken, e.id, { status: ev.target.value });
                                  await loadDashboard(adminToken);
                                  flash('Enquiry status updated.');
                                }}
                                className="rounded-lg border border-slate-300 px-2 py-1 text-xs"
                              >
                                <option value="new">New</option>
                                <option value="quoted">Quoted</option>
                                <option value="confirmed">Confirmed</option>
                                <option value="completed">Completed</option>
                                <option value="cancelled">Cancelled</option>
                              </select>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              <div>
                <h2 className="font-display text-xl font-bold text-navy mb-4">General Contact Enquiries</h2>
                {dashboard.contact_enquiries.length === 0 ? (
                  <p className="text-sm text-slate-500">No contact enquiries received yet.</p>
                ) : (
                  <div className="space-y-3">
                    {dashboard.contact_enquiries.map((c) => (
                      <div key={c.id} className="rounded-xl border border-slate-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                          <p className="text-xs font-mono text-ocean">{c.reference_code} · {c.service_required}</p>
                          <p className="font-semibold text-navy mt-0.5">{c.name} ({c.email} · {c.phone})</p>
                          <p className="text-sm text-slate-600 mt-1">{c.message}</p>
                        </div>
                        <select
                          aria-label={`Status for ${c.reference_code}`}
                          value={c.status}
                          onChange={async (ev) => {
                            await api.adminUpdateContact(adminToken, c.id, { status: ev.target.value });
                            await loadDashboard(adminToken);
                            flash('Contact status updated.');
                          }}
                          className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs shrink-0"
                        >
                          <option value="new">New</option>
                          <option value="replied">Replied</option>
                          <option value="closed">Closed</option>
                        </select>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Tours Tab */}
          {tab === 'tours' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <form onSubmit={handleCreateTour} className="lg:col-span-5 rounded-2xl border border-slate-200 p-6 space-y-4 h-fit">
                <h2 className="font-display text-lg font-bold text-navy">Add New Tour</h2>
                <input
                  required
                  placeholder="Tour title (English)"
                  value={tourTitle}
                  onChange={(e) => setTourTitle(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                />
                <input
                  placeholder="Tour title (Turkish, optional)"
                  value={tourTitleTr}
                  onChange={(e) => setTourTitleTr(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                />
                <div className="grid grid-cols-2 gap-3">
                  <select
                    value={tourCategory}
                    onChange={(e) => setTourCategory(e.target.value as TourCategory)}
                    className="rounded-xl border border-slate-300 px-3 py-2.5 text-sm"
                  >
                    <option value="mahe-island">Mahé Island</option>
                    <option value="private">Private Custom</option>
                    <option value="cruise">Cruise Shore</option>
                    <option value="turkish">Turkish Guided</option>
                  </select>
                  <input
                    placeholder="Duration (e.g. 5 Hours)"
                    value={tourDuration}
                    onChange={(e) => setTourDuration(e.target.value)}
                    className="rounded-xl border border-slate-300 px-3 py-2.5 text-sm"
                  />
                </div>
                <input
                  type="number"
                  placeholder="Price in EUR (leave blank for quote)"
                  value={tourPrice}
                  onChange={(e) => setTourPrice(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                />
                <textarea
                  required
                  rows={3}
                  placeholder="Tour description..."
                  value={tourDesc}
                  onChange={(e) => setTourDesc(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                />
                <button
                  type="submit"
                  className="w-full rounded-xl bg-sun py-2.5 text-sm font-bold text-navy hover:bg-sun-hover"
                >
                  Publish Tour
                </button>
              </form>

              <div className="lg:col-span-7 space-y-3">
                {dashboard.tours.map((t) => (
                  <div key={t.id} className="rounded-xl border border-slate-200 p-4 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs text-ocean font-medium capitalize">{t.category} · {t.duration}</p>
                      <h3 className="font-display font-bold text-navy">{t.title_en}</h3>
                      <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                        {t.price_eur !== null ? `€${t.price_eur}` : t.price_label}
                      </p>
                    </div>
                    <button
                      type="button"
                      aria-label={`Delete ${t.title_en}`}
                      onClick={() => void handleDeleteTour(t.id)}
                      className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600 transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Reviews Moderation Tab */}
          {tab === 'reviews' && (
            <div className="space-y-4">
              {dashboard.reviews.length === 0 ? (
                <p className="text-sm text-slate-500">No submitted reviews awaiting moderation yet.</p>
              ) : (
                dashboard.reviews.map((rev) => (
                  <div key={rev.id} className="rounded-xl border border-slate-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <p className="font-semibold text-navy">{rev.author_name} · {rev.rating}/5 stars</p>
                      <p className="text-sm text-slate-600 mt-1">{rev.comment}</p>
                    </div>
                    <select
                      aria-label={`Moderation status for ${rev.author_name}`}
                      value={rev.status}
                      onChange={async (ev) => {
                        await api.adminUpdateReview(
                          adminToken,
                          rev.id,
                          ev.target.value as 'pending' | 'published' | 'hidden'
                        );
                        await loadDashboard(adminToken);
                        await refreshData();
                        flash('Review status updated.');
                      }}
                      className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs shrink-0"
                    >
                      <option value="pending">Pending</option>
                      <option value="published">Published</option>
                      <option value="hidden">Hidden</option>
                    </select>
                  </div>
                ))
              )}
            </div>
          )}

          {/* Instagram Gallery Tab */}
          {tab === 'instagram' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <form onSubmit={handleAddInstagram} className="lg:col-span-5 rounded-2xl border border-slate-200 p-6 space-y-4 h-fit">
                <h2 className="font-display text-lg font-bold text-navy">Add Turkish Tour Instagram Item</h2>
                <input
                  required
                  placeholder="Turkish caption"
                  value={igCaptionTr}
                  onChange={(e) => setIgCaptionTr(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                />
                <input
                  placeholder="English caption (optional)"
                  value={igCaptionEn}
                  onChange={(e) => setIgCaptionEn(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                />
                <select
                  value={igType}
                  onChange={(e) => setIgType(e.target.value as 'photo' | 'reel')}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                >
                  <option value="reel">Reel</option>
                  <option value="photo">Photo</option>
                </select>
                <input
                  type="url"
                  required
                  placeholder="Instagram permalink"
                  value={igLink}
                  onChange={(e) => setIgLink(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                />
                <button
                  type="submit"
                  className="w-full rounded-xl bg-navy py-2.5 text-sm font-semibold text-white hover:bg-navy-soft"
                >
                  Add Item
                </button>
              </form>

              <div className="lg:col-span-7 space-y-3">
                {dashboard.instagram_posts.map((p) => (
                  <div key={p.id} className="rounded-xl border border-slate-200 p-4 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs text-ocean uppercase font-medium">{p.media_type}</p>
                      <p className="text-sm font-semibold text-navy">{p.caption_tr}</p>
                    </div>
                    <button
                      type="button"
                      aria-label={`Remove ${p.caption_tr}`}
                      onClick={async () => {
                        await api.adminDeleteInstagramPost(adminToken, p.id);
                        await loadDashboard(adminToken);
                        await refreshData();
                        flash('Instagram item removed.');
                      }}
                      className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Settings Tab */}
          {tab === 'settings' && (
            <form onSubmit={handleSaveSettings} className="max-w-3xl space-y-5 rounded-2xl border border-slate-200 p-6 sm:p-8">
              <h2 className="font-display text-xl font-bold text-navy">Platform & Branding Settings</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {(
                  [
                    ['sy_ride_url', 'SY Ride Booking URL'],
                    ['google_play_url', 'Google Play URL (optional)'],
                    ['app_store_url', 'Apple App Store URL (optional)'],
                    ['whatsapp_primary', 'Primary WhatsApp'],
                    ['whatsapp_secondary', 'Secondary WhatsApp'],
                    ['contact_email', 'Contact Email'],
                    ['instagram_turkish_handle', 'Turkish Instagram Handle'],
                    ['instagram_turkish_url', 'Turkish Instagram URL'],
                    ['google_business_url', 'Google Business Profile URL'],
                    ['tripadvisor_url', 'TripAdvisor URL'],
                  ] as [keyof SiteSettings, string][]
                ).map(([key, label]) => (
                  <div key={key}>
                    <label htmlFor={`set-${key}`} className="block text-xs font-semibold text-slate-700 mb-1">
                      {label}
                    </label>
                    <input
                      id={`set-${key}`}
                      value={settingsDraft[key] || ''}
                      onChange={(e) => setSettingsDraft({ ...settingsDraft, [key]: e.target.value })}
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                ))}
              </div>

              <div>
                <label htmlFor="set-hero" className="block text-xs font-semibold text-slate-700 mb-1">
                  Homepage Headline (English)
                </label>
                <input
                  id="set-hero"
                  value={settingsDraft.hero_headline_en || ''}
                  onChange={(e) => setSettingsDraft({ ...settingsDraft, hero_headline_en: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label htmlFor="set-announce" className="block text-xs font-semibold text-slate-700 mb-1">
                  Top Announcement Banner (optional)
                </label>
                <input
                  id="set-announce"
                  placeholder="Leave blank to hide banner"
                  value={settingsDraft.announcement_en || ''}
                  onChange={(e) => setSettingsDraft({ ...settingsDraft, announcement_en: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <button
                type="submit"
                className="rounded-xl bg-sun px-6 py-3 text-sm font-bold text-navy hover:bg-sun-hover"
              >
                Save All Settings
              </button>
            </form>
          )}
        </div>
      )}
    </PageEnter>
  );
};

const StatCard: React.FC<{ label: string; value: number }> = ({ label, value }) => (
  <div className="rounded-xl border border-slate-200 bg-white p-5">
    <p className="text-xs font-medium text-slate-500">{label}</p>
    <p className="mt-1 font-display text-3xl font-extrabold text-navy tabular-nums">{value}</p>
  </div>
);

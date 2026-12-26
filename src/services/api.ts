import type {
  AdminDashboardPayload,
  BootstrapPayload,
  ContactEnquiry,
  InstagramPost,
  LuggageEnquiry,
  Review,
  SiteSettings,
  Tour,
} from '../types/api';
import type { ContactFormInput, LuggageFormInput } from '../utils/validation';

const API_BASE = ((import.meta as unknown as { env?: Record<string, string> }).env?.VITE_API_BASE_URL || '/api/v1').replace(/\/$/, '');

async function request<T>(path: string, options: RequestInit = {}, token?: string | null): Promise<T> {
  const headers: Record<string, string> = {
    Accept: 'application/json',
    ...(options.body ? { 'Content-Type': 'application/json' } : {}),
    ...(options.headers as Record<string, string> | undefined),
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  const response = await fetch(`${API_BASE}${path}`, { ...options, headers });
  const json = await response.json().catch(() => ({}));
  if (!response.ok) {
    const errMessage = typeof json?.message === 'string' ? json.message : `Request failed (${response.status})`;
    throw new Error(errMessage);
  }
  return json as T;
}

export const api = {
  bootstrap: () => request<BootstrapPayload>('/bootstrap'),

  submitLuggageEnquiry: (payload: LuggageFormInput) =>
    request<{ message: string; data: LuggageEnquiry }>('/luggage-enquiries', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  submitContactEnquiry: (payload: ContactFormInput) =>
    request<{ message: string; data: ContactEnquiry }>('/contact-enquiries', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  submitReview: (payload: {
    author_name: string;
    origin_country: string;
    source: 'google' | 'tripadvisor' | 'direct';
    rating: number;
    comment: string;
    service_used: string;
  }) =>
    request<{ message: string; data: Review }>('/reviews', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  recordBookingIntent: (payload: {
    service_type: string;
    preferred_date?: string;
    passengers?: number;
    source_page: string;
  }) =>
    request<{ status: string }>('/booking-intents', {
      method: 'POST',
      body: JSON.stringify(payload),
    }).catch(() => ({ status: 'skipped' })),

  // Admin API (Bearer token stored strictly in React memory)
  adminStatus: () => request<{ setup_required: boolean; uses_env_passcode?: boolean }>('/admin/status'),

  adminSetup: (payload: { name: string; email: string; password: string }) =>
    request<{ token: string; user: { name: string; email: string } }>('/admin/setup', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  adminLogin: (payload: { email: string; password: string }) =>
    request<{ token: string; user: { name: string; email: string } }>('/admin/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  adminLogout: (token: string) =>
    request<{ message: string }>('/admin/logout', { method: 'POST' }, token),

  adminDashboard: (token: string) =>
    request<AdminDashboardPayload>('/admin/dashboard', {}, token),

  adminCreateTour: (token: string, payload: Partial<Tour>) =>
    request<{ data: Tour }>('/admin/tours', { method: 'POST', body: JSON.stringify(payload) }, token),

  adminDeleteTour: (token: string, id: number) =>
    request<{ message: string }>(`/admin/tours/${id}`, { method: 'DELETE' }, token),

  adminUpdateLuggage: (token: string, id: number, payload: { status?: string; quoted_price_eur?: number }) =>
    request<{ data: LuggageEnquiry }>(
      `/admin/luggage-enquiries/${id}`,
      { method: 'PATCH', body: JSON.stringify(payload) },
      token
    ),

  adminUpdateContact: (token: string, id: number, payload: { status: string }) =>
    request<{ data: ContactEnquiry }>(
      `/admin/contact-enquiries/${id}`,
      { method: 'PATCH', body: JSON.stringify(payload) },
      token
    ),

  adminCreateReview: (token: string, payload: Partial<Review>) =>
    request<{ data: Review }>('/admin/reviews', { method: 'POST', body: JSON.stringify(payload) }, token),

  adminUpdateReview: (token: string, id: number, status: 'pending' | 'published' | 'hidden') =>
    request<{ data: Review }>(
      `/admin/reviews/${id}`,
      { method: 'PATCH', body: JSON.stringify({ status }) },
      token
    ),

  adminUpdateSettings: (token: string, payload: Partial<SiteSettings>) =>
    request<{ settings: SiteSettings }>(
      '/admin/settings',
      { method: 'PUT', body: JSON.stringify(payload) },
      token
    ),

  adminCreateInstagramPost: (token: string, payload: Partial<InstagramPost>) =>
    request<{ data: InstagramPost }>(
      '/admin/instagram-posts',
      { method: 'POST', body: JSON.stringify(payload) },
      token
    ),

  adminDeleteInstagramPost: (token: string, id: number) =>
    request<{ message: string }>(`/admin/instagram-posts/${id}`, { method: 'DELETE' }, token),
};

import {
  EventItem,
  DecorationItem,
  MenuPackage,
  Inquiry,
  Testimonial,
  SiteSettings,
  MediaItem,
  AdminUser,
} from '../types';

export const API_BASE = '/api';

export async function fetchApi<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const token = localStorage.getItem('almiraj_admin_token');
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options?.headers as Record<string, string>),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await res.json();
  if (!res.ok || data.success === false) {
    throw new Error(data.message || `Request failed with status ${res.status}`);
  }

  return data;
}

// API methods
export const api = {
  // Settings
  getSettings: () => fetchApi<{ success: boolean; data: SiteSettings }>('/settings'),
  updateSettings: (body: Partial<SiteSettings>) =>
    fetchApi<{ success: boolean; message: string; data: SiteSettings }>('/settings', {
      method: 'PUT',
      body: JSON.stringify(body),
    }),

  // Events
  getEvents: (category?: string, all = false) =>
    fetchApi<{ success: boolean; data: EventItem[] }>(
      `/events?${category && category !== 'All' ? `category=${encodeURIComponent(category)}&` : ''}${all ? 'all=true' : ''}`
    ),
  getEventById: (id: string) => fetchApi<{ success: boolean; data: EventItem }>(`/events/${id}`),
  createEvent: (event: Partial<EventItem>) =>
    fetchApi<{ success: boolean; message: string; data: EventItem }>('/events', {
      method: 'POST',
      body: JSON.stringify(event),
    }),
  updateEvent: (id: string, event: Partial<EventItem>) =>
    fetchApi<{ success: boolean; message: string; data: EventItem }>(`/events/${id}`, {
      method: 'PUT',
      body: JSON.stringify(event),
    }),
  deleteEvent: (id: string) =>
    fetchApi<{ success: boolean; message: string }>(`/events/${id}`, {
      method: 'DELETE',
    }),

  // Decorations
  getDecorations: (category?: string, all = false) =>
    fetchApi<{ success: boolean; data: DecorationItem[] }>(
      `/decorations?${category && category !== 'All' ? `category=${encodeURIComponent(category)}&` : ''}${all ? 'all=true' : ''}`
    ),
  getDecorationById: (id: string) =>
    fetchApi<{ success: boolean; data: DecorationItem }>(`/decorations/${id}`),
  createDecoration: (decor: Partial<DecorationItem>) =>
    fetchApi<{ success: boolean; message: string; data: DecorationItem }>('/decorations', {
      method: 'POST',
      body: JSON.stringify(decor),
    }),
  updateDecoration: (id: string, decor: Partial<DecorationItem>) =>
    fetchApi<{ success: boolean; message: string; data: DecorationItem }>(`/decorations/${id}`, {
      method: 'PUT',
      body: JSON.stringify(decor),
    }),
  deleteDecoration: (id: string) =>
    fetchApi<{ success: boolean; message: string }>(`/decorations/${id}`, {
      method: 'DELETE',
    }),

  // Menus
  getMenus: (all = false) =>
    fetchApi<{ success: boolean; data: MenuPackage[] }>(`/menus${all ? '?all=true' : ''}`),
  getMenuById: (id: string) => fetchApi<{ success: boolean; data: MenuPackage }>(`/menus/${id}`),
  createMenu: (menu: Partial<MenuPackage>) =>
    fetchApi<{ success: boolean; message: string; data: MenuPackage }>('/menus', {
      method: 'POST',
      body: JSON.stringify(menu),
    }),
  updateMenu: (id: string, menu: Partial<MenuPackage>) =>
    fetchApi<{ success: boolean; message: string; data: MenuPackage }>(`/menus/${id}`, {
      method: 'PUT',
      body: JSON.stringify(menu),
    }),
  deleteMenu: (id: string) =>
    fetchApi<{ success: boolean; message: string }>(`/menus/${id}`, {
      method: 'DELETE',
    }),

  // Inquiries
  createInquiry: (inquiry: Partial<Inquiry>) =>
    fetchApi<{ success: boolean; message: string; data: Inquiry }>('/inquiries', {
      method: 'POST',
      body: JSON.stringify(inquiry),
    }),
  getInquiries: (status?: string, search?: string) =>
    fetchApi<{ success: boolean; data: Inquiry[] }>(
      `/inquiries?${status ? `status=${encodeURIComponent(status)}&` : ''}${search ? `search=${encodeURIComponent(search)}` : ''}`
    ),
  getInquiryById: (id: string) => fetchApi<{ success: boolean; data: Inquiry }>(`/inquiries/${id}`),
  updateInquiry: (id: string, updates: Partial<Inquiry>) =>
    fetchApi<{ success: boolean; message: string; data: Inquiry }>(`/inquiries/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(updates),
    }),
  deleteInquiry: (id: string) =>
    fetchApi<{ success: boolean; message: string }>(`/inquiries/${id}`, {
      method: 'DELETE',
    }),

  // Testimonials
  getTestimonials: (all = false) =>
    fetchApi<{ success: boolean; data: Testimonial[] }>(`/testimonials${all ? '?all=true' : ''}`),
  createTestimonial: (t: Partial<Testimonial>) =>
    fetchApi<{ success: boolean; message: string; data: Testimonial }>('/testimonials', {
      method: 'POST',
      body: JSON.stringify(t),
    }),
  updateTestimonial: (id: string, t: Partial<Testimonial>) =>
    fetchApi<{ success: boolean; message: string; data: Testimonial }>(`/testimonials/${id}`, {
      method: 'PUT',
      body: JSON.stringify(t),
    }),
  deleteTestimonial: (id: string) =>
    fetchApi<{ success: boolean; message: string }>(`/testimonials/${id}`, {
      method: 'DELETE',
    }),

  // Media
  getMedia: (category?: string) =>
    fetchApi<{ success: boolean; data: MediaItem[] }>(
      `/media${category ? `?category=${encodeURIComponent(category)}` : ''}`
    ),
  createMedia: (media: Partial<MediaItem>) =>
    fetchApi<{ success: boolean; message: string; data: MediaItem }>('/media', {
      method: 'POST',
      body: JSON.stringify(media),
    }),
  deleteMedia: (id: string) =>
    fetchApi<{ success: boolean; message: string }>(`/media/${id}`, {
      method: 'DELETE',
    }),

  // Stats
  getStats: () => fetchApi<{ success: boolean; data: any }>('/stats'),

  // Auth
  login: (email: string, password: string) =>
    fetchApi<{ success: boolean; token: string; user: AdminUser; message: string }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
  getMe: () => fetchApi<{ success: boolean; user: AdminUser }>('/auth/me'),
  logout: () =>
    fetchApi<{ success: boolean; message: string }>('/auth/logout', {
      method: 'POST',
    }),
  updateProfile: (body: any) =>
    fetchApi<{ success: boolean; message: string; user: AdminUser }>('/auth/profile', {
      method: 'PUT',
      body: JSON.stringify(body),
    }),

  // Cloudinary
  getCloudinaryConfig: () =>
    fetchApi<{
      success: boolean;
      data: {
        cloudName: string;
        apiKey: string;
        uploadPreset: string;
        isConfigured: boolean;
        hasFullCredentials: boolean;
      };
    }>('/cloudinary/config'),

  uploadToCloudinary: (params: {
    image: string; // base64 or data uri
    folder?: string;
    title?: string;
    category?: string;
  }) =>
    fetchApi<{
      success: boolean;
      message: string;
      data: {
        url: string;
        publicId: string;
        thumbnailUrl: string;
        format: string;
        width: number;
        height: number;
        mediaItem?: MediaItem;
      };
    }>('/cloudinary/upload', {
      method: 'POST',
      body: JSON.stringify(params),
    }),

  getCloudinarySignature: (folder?: string) =>
    fetchApi<{
      success: boolean;
      data: {
        signature: string;
        timestamp: number;
        folder: string;
        apiKey: string;
        cloudName: string;
      };
    }>('/cloudinary/sign', {
      method: 'POST',
      body: JSON.stringify({ folder }),
    }),
};

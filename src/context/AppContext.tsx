import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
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
import { api } from '../lib/api';
import { VENUE_ADDONS } from '../data/addons';

export type AppView =
  | 'home'
  | 'events'
  | 'event-detail'
  | 'decorations'
  | 'menus'
  | 'planner'
  | 'gallery'
  | 'contact'
  | 'track-inquiry'
  | 'admin-login'
  | 'admin-dashboard'
  | 'admin-events'
  | 'admin-decorations'
  | 'admin-menus'
  | 'admin-inquiries'
  | 'admin-media'
  | 'admin-testimonials'
  | 'admin-settings'
  | 'admin-profile';

export interface PlannerState {
  eventType: string;
  eventDate: string;
  timeSlot: 'Lunch (12:00 PM - 4:00 PM)' | 'Dinner (7:30 PM - 11:30 PM)';
  guestCount: number;
  hallId: string;
  selectedDecorId: string;
  selectedMenuId: string;
  selectedDishes: string[];
  selectedAddonIds: string[];
  clientName: string;
  clientPhone: string;
  clientEmail: string;
  additionalNotes: string;
}

interface AppContextType {
  currentView: AppView;
  setCurrentView: (view: AppView) => void;
  selectedEventId: string | null;
  setSelectedEventId: (id: string | null) => void;
  trackedInquiryRef: string;
  setTrackedInquiryRef: (ref: string) => void;
  
  // Data
  settings: SiteSettings | null;
  events: EventItem[];
  decorations: DecorationItem[];
  menus: MenuPackage[];
  testimonials: Testimonial[];
  media: MediaItem[];
  inquiries: Inquiry[];
  adminUser: AdminUser | null;
  isLoading: boolean;
  error: string | null;

  // Planner
  planner: PlannerState;
  setPlanner: React.Dispatch<React.SetStateAction<PlannerState>>;
  updatePlanner: (fields: Partial<PlannerState>) => void;
  resetPlanner: () => void;
  calculatedSummary: {
    hallRent: number;
    menuCost: number;
    decorCost: number;
    addonsCost: number;
    subtotal: number;
    taxAmount: number;
    grandTotal: number;
    hallObj?: any;
    decorObj?: DecorationItem;
    menuObj?: MenuPackage;
  };
  generateWhatsAppLink: () => string;
  generateWhatsAppMessageText: () => string;

  // Actions
  refreshAllData: () => Promise<void>;
  submitBookingInquiry: () => Promise<Inquiry>;
  handleAdminLogin: (user: AdminUser, token: string) => void;
  handleAdminLogout: () => Promise<void>;
  notifySuccess: (msg: string) => void;
  notifyError: (msg: string) => void;
  toastMessage: { text: string; type: 'success' | 'error' } | null;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const INITIAL_PLANNER: PlannerState = {
  eventType: 'Barat',
  eventDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  timeSlot: 'Dinner (7:30 PM - 11:30 PM)',
  guestCount: 450,
  hallId: 'hall-imperial',
  selectedDecorId: 'decor-royal-gold',
  selectedMenuId: 'menu-imperial-royal',
  selectedDishes: [],
  selectedAddonIds: ['addon-cold-pyro', 'addon-valet-vip'],
  clientName: '',
  clientPhone: '',
  clientEmail: '',
  additionalNotes: '',
};

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentView, setCurrentView] = useState<AppView>('home');
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const [trackedInquiryRef, setTrackedInquiryRef] = useState<string>('');

  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [events, setEvents] = useState<EventItem[]>([]);
  const [decorations, setDecorations] = useState<DecorationItem[]>([]);
  const [menus, setMenus] = useState<MenuPackage[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [media, setMedia] = useState<MediaItem[]>([]);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [adminUser, setAdminUser] = useState<AdminUser | null>(null);

  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  const [planner, setPlanner] = useState<PlannerState>(INITIAL_PLANNER);

  const notifySuccess = (text: string) => {
    setToastMessage({ text, type: 'success' });
    setTimeout(() => setToastMessage(null), 4000);
  };

  const notifyError = (text: string) => {
    setToastMessage({ text, type: 'error' });
    setTimeout(() => setToastMessage(null), 5000);
  };

  const refreshAllData = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const [sRes, eRes, dRes, mRes, tRes, medRes] = await Promise.all([
        api.getSettings().catch(() => ({ data: null })),
        api.getEvents().catch(() => ({ data: [] })),
        api.getDecorations().catch(() => ({ data: [] })),
        api.getMenus().catch(() => ({ data: [] })),
        api.getTestimonials().catch(() => ({ data: [] })),
        api.getMedia().catch(() => ({ data: [] })),
      ]);

      if (sRes.data) setSettings(sRes.data);
      if (eRes.data) setEvents(eRes.data);
      if (dRes.data) setDecorations(dRes.data);
      if (mRes.data) setMenus(mRes.data);
      if (tRes.data) setTestimonials(tRes.data);
      if (medRes.data) setMedia(medRes.data);

      // Check admin status
      const token = localStorage.getItem('almiraj_admin_token');
      if (token) {
        try {
          const meRes = await api.getMe();
          if (meRes.user) {
            setAdminUser(meRes.user);
            const inqRes = await api.getInquiries();
            if (inqRes.data) setInquiries(inqRes.data);
          }
        } catch {
          localStorage.removeItem('almiraj_admin_token');
          setAdminUser(null);
        }
      }
    } catch (err: any) {
      setError(err.message || 'Failed to initialize banquet data.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    refreshAllData();
  }, []);

  const updatePlanner = (fields: Partial<PlannerState>) => {
    setPlanner((prev) => ({ ...prev, ...fields }));
  };

  const resetPlanner = () => {
    setPlanner(INITIAL_PLANNER);
  };

  // Live Calculations
  const calculatedSummary = (() => {
    const hallObj = settings?.halls?.find((h) => h.id === planner.hallId) || settings?.halls?.[0];
    const decorObj = decorations.find((d) => d.id === planner.selectedDecorId);
    const menuObj = menus.find((m) => m.id === planner.selectedMenuId);

    const hallRent = hallObj?.baseRent || 300000;
    const menuRate = menuObj?.pricePerPerson || 3000;
    const menuCost = menuRate * (planner.guestCount || 100);
    const decorCost = decorObj?.price || 0;

    const addonsCost = planner.selectedAddonIds.reduce((sum, id) => {
      const found = VENUE_ADDONS.find((a) => a.id === id);
      return sum + (found?.price || 0);
    }, 0);

    const subtotal = hallRent + menuCost + decorCost + addonsCost;
    const taxRate = (settings?.taxRatePercentage || 5) / 100;
    const taxAmount = Math.round(subtotal * taxRate);
    const grandTotal = subtotal + taxAmount;

    return {
      hallRent,
      menuCost,
      decorCost,
      addonsCost,
      subtotal,
      taxAmount,
      grandTotal,
      hallObj,
      decorObj,
      menuObj,
    };
  })();

  const generateWhatsAppMessageText = () => {
    const { hallObj, decorObj, menuObj, grandTotal } = calculatedSummary;
    const venueName = settings?.venueName || 'Al-Miraj Grand Marquee';
    const currency = settings?.currencySymbol || 'Rs.';

    const selectedAddonNames = planner.selectedAddonIds
      .map((id) => VENUE_ADDONS.find((a) => a.id === id)?.name)
      .filter(Boolean)
      .join(', ');

    return `✨ *ROYAL EVENT BOOKING INQUIRY* ✨
🏛️ *Venue:* ${venueName}
----------------------------------------
👤 *Client Name:* ${planner.clientName || 'Valued Guest'}
📞 *Contact Number:* ${planner.clientPhone || 'Not provided'}
${planner.clientEmail ? `📧 *Email:* ${planner.clientEmail}\n` : ''}
🎊 *Event Type:* ${planner.eventType}
📅 *Event Date:* ${planner.eventDate}
⏰ *Time Slot:* ${planner.timeSlot}
👥 *Expected Guests:* ${planner.guestCount} Guests
🏛️ *Selected Hall:* ${hallObj?.name || 'Grand Imperial Hall'}

🎨 *Decoration Theme:*
${decorObj ? `${decorObj.name} (${currency} ${decorObj.price.toLocaleString()})` : 'Standard Venue Ambience'}

🍽️ *Banquet Menu Package:*
${menuObj ? `${menuObj.name} - @ ${currency} ${menuObj.pricePerPerson.toLocaleString()} / Person` : 'Custom Food Selection'}

${selectedAddonNames ? `💎 *Selected VIP Add-ons:*\n${selectedAddonNames}\n` : ''}
${planner.additionalNotes ? `📝 *Special Requests:*\n"${planner.additionalNotes}"\n` : ''}
----------------------------------------
💰 *Estimated Budget:* ${currency} ${grandTotal.toLocaleString()}
*(Includes Hall, Luxury Catering, Decor, Add-ons & Taxes)*

Please confirm availability and share the formal quotation!`;
  };

  const generateWhatsAppLink = () => {
    const rawNumber = settings?.whatsappNumber || '+923001234567';
    const cleanNumber = rawNumber.replace(/[^0-9]/g, '');
    const message = generateWhatsAppMessageText();
    return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
  };

  const submitBookingInquiry = async (): Promise<Inquiry> => {
    const { hallObj, decorObj, menuObj, grandTotal } = calculatedSummary;
    const payload = {
      clientName: planner.clientName,
      clientPhone: planner.clientPhone,
      clientEmail: planner.clientEmail,
      eventType: planner.eventType,
      eventDate: planner.eventDate,
      timeSlot: planner.timeSlot,
      guestCount: planner.guestCount,
      hallName: hallObj?.name || 'The Imperial Grand Hall',
      decorationId: decorObj?.id,
      decorationName: decorObj?.name,
      menuId: menuObj?.id,
      menuName: menuObj?.name,
      customMenuDishes: planner.selectedDishes,
      selectedAddons: planner.selectedAddonIds.map(
        (id) => VENUE_ADDONS.find((a) => a.id === id)?.name || id
      ),
      estimatedTotal: grandTotal,
      additionalNotes: planner.additionalNotes,
    };

    const res = await api.createInquiry(payload);
    if (res.data) {
      setTrackedInquiryRef(res.data.refNumber);
    }
    return res.data;
  };

  const handleAdminLogin = (user: AdminUser, token: string) => {
    localStorage.setItem('almiraj_admin_token', token);
    setAdminUser(user);
    setCurrentView('admin-dashboard');
    notifySuccess(`Welcome back, ${user.name}!`);
    refreshAllData();
  };

  const handleAdminLogout = async () => {
    try {
      await api.logout();
    } catch {}
    localStorage.removeItem('almiraj_admin_token');
    setAdminUser(null);
    setCurrentView('home');
    notifySuccess('You have been logged out securely.');
  };

  return (
    <AppContext.Provider
      value={{
        currentView,
        setCurrentView,
        selectedEventId,
        setSelectedEventId,
        trackedInquiryRef,
        setTrackedInquiryRef,
        settings,
        events,
        decorations,
        menus,
        testimonials,
        media,
        inquiries,
        adminUser,
        isLoading,
        error,
        planner,
        setPlanner,
        updatePlanner,
        resetPlanner,
        calculatedSummary,
        generateWhatsAppLink,
        generateWhatsAppMessageText,
        refreshAllData,
        submitBookingInquiry,
        handleAdminLogin,
        handleAdminLogout,
        notifySuccess,
        notifyError,
        toastMessage,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

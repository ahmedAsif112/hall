import React, { useState } from 'react';
import { useApp, AppView } from '../../context/AppContext';
import { api } from '../../lib/api';
import {
  EventItem,
  DecorationItem,
  MenuPackage,
  Inquiry,
  Testimonial,
  MediaItem,
  EventCategory,
  DecorCategory,
} from '../../types';
import {
  LayoutDashboard,
  Calendar,
  Sparkles,
  UtensilsCrossed,
  FileText,
  Camera,
  Star,
  Settings as SettingsIcon,
  UserCheck,
  LogOut,
  Plus,
  Trash2,
  Edit,
  Eye,
  CheckCircle2,
  Clock,
  XCircle,
  MessageCircle,
  Search,
  RefreshCw,
  Crown,
  DollarSign,
  TrendingUp,
  Users,
  Check,
  X,
  ExternalLink,
  UploadCloud,
} from 'lucide-react';
import { CloudinaryUpload } from '../CloudinaryUpload';

export const AdminDashboard: React.FC = () => {
  const {
    adminUser,
    handleAdminLogout,
    currentView,
    setCurrentView,
    inquiries,
    events,
    decorations,
    menus,
    testimonials,
    media,
    settings,
    refreshAllData,
    notifySuccess,
    notifyError,
  } = useApp();

  // Active Admin Sub-Tab
  const [activeTab, setActiveTab] = useState<
    | 'dashboard'
    | 'inquiries'
    | 'events'
    | 'decorations'
    | 'menus'
    | 'media'
    | 'testimonials'
    | 'settings'
    | 'profile'
  >('dashboard');

  // Search & Filter States
  const [inquirySearch, setInquirySearch] = useState('');
  const [inquiryStatusFilter, setInquiryStatusFilter] = useState('All');
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);

  // Modal States
  const [eventModalOpen, setEventModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<Partial<EventItem> | null>(null);

  const [decorModalOpen, setDecorModalOpen] = useState(false);
  const [editingDecor, setEditingDecor] = useState<Partial<DecorationItem> | null>(null);

  const [menuModalOpen, setMenuModalOpen] = useState(false);
  const [editingMenu, setEditingMenu] = useState<Partial<MenuPackage> | null>(null);

  const [mediaModalOpen, setMediaModalOpen] = useState(false);
  const [newMedia, setNewMedia] = useState<Partial<MediaItem>>({
    title: '',
    url: '',
    type: 'image',
    category: 'Grand Ballroom',
  });

  const [testimonialModalOpen, setTestimonialModalOpen] = useState(false);
  const [editingTestimonial, setEditingTestimonial] = useState<Partial<Testimonial> | null>(null);

  const [isSaving, setIsSaving] = useState(false);

  // Profile Form State
  const [profileName, setProfileName] = useState(adminUser?.name || 'Grand Marquee Administrator');
  const [profileEmail, setProfileEmail] = useState(adminUser?.email || 'admin@almirajmarquee.com');
  const [newPassword, setNewPassword] = useState('');

  // Venue Settings State
  const [venueSettingsForm, setVenueSettingsForm] = useState(settings || ({} as any));

  // Sync settings when loaded
  React.useEffect(() => {
    if (settings) {
      setVenueSettingsForm(settings);
    }
  }, [settings]);

  // Calculations for KPI Dashboard
  const totalInquiriesCount = inquiries.length;
  const newInquiriesCount = inquiries.filter((i) => i.status === 'New').length;
  const confirmedInquiriesCount = inquiries.filter((i) => i.status === 'Confirmed').length;
  const totalProjectedRevenue = inquiries
    .filter((i) => i.status === 'Confirmed')
    .reduce((sum, i) => sum + (i.estimatedTotal || 0), 0);

  const cleanWhatsapp = (settings?.whatsappNumber || '+923001234567').replace(/[^0-9]/g, '');

  // Handlers for Inquiries
  const handleUpdateInquiryStatus = async (id: string, status: any) => {
    try {
      await api.updateInquiry(id, { status });
      notifySuccess(`Inquiry status updated to ${status}`);
      refreshAllData();
      if (selectedInquiry && selectedInquiry.id === id) {
        setSelectedInquiry({ ...selectedInquiry, status });
      }
    } catch (err: any) {
      notifyError(err.message || 'Failed to update status');
    }
  };

  const handleDeleteInquiry = async (id: string) => {
    if (!window.confirm('Are you sure you want to permanently delete this inquiry?')) return;
    try {
      await api.deleteInquiry(id);
      notifySuccess('Inquiry deleted successfully');
      setSelectedInquiry(null);
      refreshAllData();
    } catch (err: any) {
      notifyError(err.message || 'Failed to delete inquiry');
    }
  };

  // Handlers for Events
  const handleSaveEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingEvent?.title || !editingEvent?.coverImage) {
      notifyError('Please fill in title and cover image URL');
      return;
    }
    setIsSaving(true);
    try {
      if (editingEvent.id) {
        await api.updateEvent(editingEvent.id, editingEvent);
        notifySuccess('Event story updated successfully');
      } else {
        await api.createEvent({
          ...editingEvent,
          galleryImages: editingEvent.galleryImages || [editingEvent.coverImage],
          featured: editingEvent.featured ?? true,
          published: editingEvent.published ?? true,
        });
        notifySuccess('New celebration event created successfully');
      }
      setEventModalOpen(false);
      setEditingEvent(null);
      refreshAllData();
    } catch (err: any) {
      notifyError(err.message || 'Failed to save event');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteEvent = async (id: string) => {
    if (!window.confirm('Delete this event showcase from the website?')) return;
    try {
      await api.deleteEvent(id);
      notifySuccess('Event deleted');
      refreshAllData();
    } catch (err: any) {
      notifyError(err.message || 'Failed to delete event');
    }
  };

  // Handlers for Decorations
  const handleSaveDecor = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingDecor?.name || !editingDecor?.images?.length) {
      notifyError('Please enter theme name and at least one image URL');
      return;
    }
    setIsSaving(true);
    try {
      if (editingDecor.id) {
        await api.updateDecoration(editingDecor.id, editingDecor);
        notifySuccess('Decor theme updated');
      } else {
        await api.createDecoration({
          ...editingDecor,
          price: Number(editingDecor.price) || 150000,
          category: editingDecor.category || 'Stage',
          features: editingDecor.features || ['Premium floral canopy', 'Imported chandeliers', 'LED mood lighting'],
          active: true,
          featured: true,
        });
        notifySuccess('New decor theme created');
      }
      setDecorModalOpen(false);
      setEditingDecor(null);
      refreshAllData();
    } catch (err: any) {
      notifyError(err.message || 'Failed to save decor');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteDecor = async (id: string) => {
    if (!window.confirm('Delete this decor package?')) return;
    try {
      await api.deleteDecoration(id);
      notifySuccess('Decor theme deleted');
      refreshAllData();
    } catch (err: any) {
      notifyError(err.message || 'Failed to delete decor');
    }
  };

  // Handlers for Menus
  const handleSaveMenu = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingMenu?.name || !editingMenu?.pricePerPerson) {
      notifyError('Please enter menu package name and price per head');
      return;
    }
    setIsSaving(true);
    try {
      if (editingMenu.id) {
        await api.updateMenu(editingMenu.id, editingMenu);
        notifySuccess('Banquet menu updated');
      } else {
        await api.createMenu({
          ...editingMenu,
          pricePerPerson: Number(editingMenu.pricePerPerson),
          minGuests: Number(editingMenu.minGuests) || 200,
          image: editingMenu.image || 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
          categories: editingMenu.categories || [
            {
              name: 'Royal Main Entrées',
              items: [
                { id: 'd-1', name: 'Mutton Kunna Gosht', category: 'Main', description: 'Slow-cooked in clay pots' },
                { id: 'd-2', name: 'Chicken Biryani Special', category: 'Rice', description: 'Aged basmati with saffron' }
              ]
            }
          ],
          active: true,
          isPopular: editingMenu.isPopular ?? false,
        });
        notifySuccess('New banquet menu package created');
      }
      setMenuModalOpen(false);
      setEditingMenu(null);
      refreshAllData();
    } catch (err: any) {
      notifyError(err.message || 'Failed to save menu');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteMenu = async (id: string) => {
    if (!window.confirm('Delete this banquet menu package?')) return;
    try {
      await api.deleteMenu(id);
      notifySuccess('Menu package deleted');
      refreshAllData();
    } catch (err: any) {
      notifyError(err.message || 'Failed to delete menu');
    }
  };

  // Handlers for Media
  const handleAddMedia = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMedia.title || !newMedia.url) {
      notifyError('Please enter media title and URL');
      return;
    }
    setIsSaving(true);
    try {
      await api.createMedia(newMedia);
      notifySuccess('Media added to gallery');
      setMediaModalOpen(false);
      setNewMedia({ title: '', url: '', type: 'image', category: 'Grand Ballroom' });
      refreshAllData();
    } catch (err: any) {
      notifyError(err.message || 'Failed to add media');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteMedia = async (id: string) => {
    if (!window.confirm('Delete this media item?')) return;
    try {
      await api.deleteMedia(id);
      notifySuccess('Media deleted');
      refreshAllData();
    } catch (err: any) {
      notifyError(err.message || 'Failed to delete media');
    }
  };

  // Handlers for Testimonials
  const handleSaveTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTestimonial?.clientName || !editingTestimonial?.comment) {
      notifyError('Please enter client name and testimonial text');
      return;
    }
    setIsSaving(true);
    try {
      if (editingTestimonial.id) {
        await api.updateTestimonial(editingTestimonial.id, editingTestimonial);
        notifySuccess('Review updated');
      } else {
        await api.createTestimonial({
          ...editingTestimonial,
          rating: Number(editingTestimonial.rating) || 5,
          published: true,
          date: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
        });
        notifySuccess('Review created');
      }
      setTestimonialModalOpen(false);
      setEditingTestimonial(null);
      refreshAllData();
    } catch (err: any) {
      notifyError(err.message || 'Failed to save testimonial');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteTestimonial = async (id: string) => {
    if (!window.confirm('Delete this review?')) return;
    try {
      await api.deleteTestimonial(id);
      notifySuccess('Review deleted');
      refreshAllData();
    } catch (err: any) {
      notifyError(err.message || 'Failed to delete review');
    }
  };

  // Handler for Venue Settings
  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await api.updateSettings(venueSettingsForm);
      notifySuccess('Banquet settings updated successfully');
      refreshAllData();
    } catch (err: any) {
      notifyError(err.message || 'Failed to update settings');
    } finally {
      setIsSaving(false);
    }
  };

  // Handler for Profile Update
  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await api.updateProfile({
        name: profileName,
        email: profileEmail,
        password: newPassword || undefined,
      });
      notifySuccess('Admin profile and credentials updated');
      setNewPassword('');
      refreshAllData();
    } catch (err: any) {
      notifyError(err.message || 'Failed to update profile');
    } finally {
      setIsSaving(false);
    }
  };

  // Filter inquiries
  const filteredInquiries = inquiries.filter((inq) => {
    const matchStatus = inquiryStatusFilter === 'All' || inq.status === inquiryStatusFilter;
    const matchSearch =
      !inquirySearch ||
      inq.refNumber.toLowerCase().includes(inquirySearch.toLowerCase()) ||
      inq.clientName.toLowerCase().includes(inquirySearch.toLowerCase()) ||
      inq.clientPhone.includes(inquirySearch);
    return matchStatus && matchSearch;
  });

  return (
    <div className="bg-[#07110F] text-stone-100 min-h-screen">
      {/* Top Admin CMS Bar */}
      <div className="bg-[#0B1916] border-b border-[#D4AF37]/30 px-4 sm:px-8 py-3 flex items-center justify-between shadow-lg sticky top-0 z-40">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#D4AF37] to-[#8C6D23] p-[1px] flex items-center justify-center">
            <div className="w-full h-full bg-[#0B1916] rounded-[7px] flex items-center justify-center">
              <Crown className="w-5 h-5 text-[#D4AF37]" />
            </div>
          </div>
          <div>
            <h1 className="font-serif text-sm sm:text-base font-bold text-white leading-tight">
              Al-Miraj CMS Portal
            </h1>
            <span className="text-[10px] text-[#D4AF37] uppercase tracking-wider font-semibold block">
              {adminUser?.role || 'Super Administrator'}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          <button
            onClick={() => {
              setCurrentView('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-1.5 text-xs text-stone-300 hover:text-white px-3 py-1.5 rounded-lg bg-[#142924] border border-stone-700 transition"
          >
            <ExternalLink className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span className="hidden sm:inline">View Public Website</span>
          </button>

          <button
            onClick={refreshAllData}
            title="Refresh All Database Data"
            className="p-2 rounded-lg bg-[#142924] border border-[#D4AF37]/30 text-stone-300 hover:text-white transition"
          >
            <RefreshCw className="w-4 h-4 text-[#D4AF37]" />
          </button>

          <button
            onClick={handleAdminLogout}
            className="flex items-center gap-1.5 text-xs text-red-300 hover:text-white px-3 py-1.5 rounded-lg bg-red-950/60 border border-red-800 hover:bg-red-900 transition"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Sign Out</span>
          </button>
        </div>
      </div>

      {/* Main Admin Content Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Navigation Tabs Header */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-4 mb-8 border-b border-stone-800 scrollbar-none">
          {[
            { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
            { id: 'inquiries', label: `Inquiries (${newInquiriesCount} New)`, icon: FileText, badge: newInquiriesCount > 0 },
            { id: 'events', label: 'Events Archive', icon: Calendar },
            { id: 'decorations', label: 'Decor Themes', icon: Sparkles },
            { id: 'menus', label: 'Banquet Menus', icon: UtensilsCrossed },
            { id: 'media', label: 'Gallery Media', icon: Camera },
            { id: 'testimonials', label: 'Reviews', icon: Star },
            { id: 'settings', label: 'Venue Settings', icon: SettingsIcon },
            { id: 'profile', label: 'Admin Profile', icon: UserCheck },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition flex items-center gap-2 ${
                  isActive
                    ? 'bg-[#D4AF37] text-stone-950 shadow-lg shadow-amber-500/20'
                    : 'bg-[#142924]/80 text-stone-300 hover:bg-[#142924] hover:text-white border border-[#D4AF37]/20'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-stone-950' : 'text-[#D4AF37]'}`} />
                <span>{tab.label}</span>
                {tab.badge && (
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                )}
              </button>
            );
          })}
        </div>

        {/* TAB 1: OVERVIEW & ANALYTICS DASHBOARD */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8 animate-in fade-in duration-300">
            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              <div className="bg-[#142924]/70 border border-[#D4AF37]/30 rounded-2xl p-5 space-y-2">
                <div className="flex items-center justify-between text-stone-400 text-xs font-semibold uppercase">
                  <span>Total Inquiries</span>
                  <FileText className="w-4 h-4 text-[#D4AF37]" />
                </div>
                <div className="font-serif text-3xl font-bold text-white">{totalInquiriesCount}</div>
                <div className="text-[11px] text-amber-200/80">{newInquiriesCount} Awaiting Response</div>
              </div>

              <div className="bg-[#142924]/70 border border-[#D4AF37]/30 rounded-2xl p-5 space-y-2">
                <div className="flex items-center justify-between text-stone-400 text-xs font-semibold uppercase">
                  <span>Confirmed Bookings</span>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="font-serif text-3xl font-bold text-emerald-300">{confirmedInquiriesCount}</div>
                <div className="text-[11px] text-stone-400">Locked in venue calendar</div>
              </div>

              <div className="bg-[#142924]/70 border border-[#D4AF37]/30 rounded-2xl p-5 space-y-2">
                <div className="flex items-center justify-between text-stone-400 text-xs font-semibold uppercase">
                  <span>Active Decor & Menus</span>
                  <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                </div>
                <div className="font-serif text-3xl font-bold text-amber-100">
                  {decorations.length + menus.length}
                </div>
                <div className="text-[11px] text-stone-400">{decorations.length} Themes | {menus.length} Menus</div>
              </div>

              <div className="bg-[#142924]/70 border border-[#D4AF37]/30 rounded-2xl p-5 space-y-2">
                <div className="flex items-center justify-between text-stone-400 text-xs font-semibold uppercase">
                  <span>Pipeline Value</span>
                  <TrendingUp className="w-4 h-4 text-[#D4AF37]" />
                </div>
                <div className="font-serif text-2xl sm:text-3xl font-bold text-[#F5E6BE]">
                  {settings?.currencySymbol || 'Rs.'} {(totalProjectedRevenue / 1000000).toFixed(2)}M
                </div>
                <div className="text-[11px] text-stone-400">Confirmed Booking Volume</div>
              </div>
            </div>

            {/* Recent Inquiries Quick Table */}
            <div className="bg-[#142924]/60 border border-[#D4AF37]/25 rounded-3xl p-6 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-white">
                    Recent Customer Inquiries
                  </h3>
                  <p className="text-xs text-stone-400">
                    Latest reservation inquiries placed through the website planner
                  </p>
                </div>

                <button
                  onClick={() => setActiveTab('inquiries')}
                  className="text-xs text-[#D4AF37] font-semibold hover:underline"
                >
                  View All Inquiries →
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-stone-800 text-stone-400 uppercase text-[10px]">
                    <tr>
                      <th className="py-3 px-3">Ref / Client</th>
                      <th className="py-3 px-3">Event & Date</th>
                      <th className="py-3 px-3">Guests</th>
                      <th className="py-3 px-3">Est. Amount</th>
                      <th className="py-3 px-3">Status</th>
                      <th className="py-3 px-3 text-right">Quick Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-800/60">
                    {inquiries.slice(0, 5).map((inq) => (
                      <tr key={inq.id} className="hover:bg-white/5 transition">
                        <td className="py-3 px-3 font-medium">
                          <div className="text-white font-semibold">{inq.clientName}</div>
                          <div className="text-stone-400 text-[10px] font-mono">{inq.refNumber} • {inq.clientPhone}</div>
                        </td>
                        <td className="py-3 px-3">
                          <div className="text-amber-200 font-medium">{inq.eventType}</div>
                          <div className="text-stone-400 text-[11px]">{inq.eventDate} ({inq.hallName})</div>
                        </td>
                        <td className="py-3 px-3 text-stone-300">{inq.guestCount} Guests</td>
                        <td className="py-3 px-3 font-bold text-amber-100">
                          {settings?.currencySymbol || 'Rs.'} {inq.estimatedTotal.toLocaleString()}
                        </td>
                        <td className="py-3 px-3">
                          <select
                            value={inq.status}
                            onChange={(e) => handleUpdateInquiryStatus(inq.id, e.target.value)}
                            className="bg-[#0B1916] border border-stone-700 rounded-lg px-2 py-1 text-[11px] text-white focus:outline-none focus:border-[#D4AF37]"
                          >
                            <option value="New">New</option>
                            <option value="Contacted">Contacted</option>
                            <option value="Confirmed">Confirmed</option>
                            <option value="Cancelled">Cancelled</option>
                          </select>
                        </td>
                        <td className="py-3 px-3 text-right space-x-2">
                          <button
                            onClick={() => {
                              setSelectedInquiry(inq);
                              setActiveTab('inquiries');
                            }}
                            className="px-2.5 py-1 rounded bg-[#0B1916] text-[#D4AF37] hover:bg-[#142924] border border-[#D4AF37]/30 text-[11px]"
                          >
                            View
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: INQUIRIES & RESERVATIONS MANAGER */}
        {activeTab === 'inquiries' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-serif text-2xl font-bold text-white">
                  Booking & Quotation Inquiries
                </h2>
                <p className="text-xs text-stone-400">
                  Track client leads, update reservation statuses, and send customized WhatsApp replies.
                </p>
              </div>

              {/* Status Filter Buttons */}
              <div className="flex items-center gap-1.5 overflow-x-auto">
                {['All', 'New', 'Contacted', 'Confirmed', 'Cancelled'].map((status) => (
                  <button
                    key={status}
                    onClick={() => setInquiryStatusFilter(status)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                      inquiryStatusFilter === status
                        ? 'bg-[#D4AF37] text-stone-950'
                        : 'bg-[#142924] text-stone-300 hover:bg-[#1f3d36] border border-stone-800'
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>

            {/* Search */}
            <div className="relative">
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search inquiries by Reference #, Client Name, or Phone..."
                value={inquirySearch}
                onChange={(e) => setInquirySearch(e.target.value)}
                className="w-full bg-[#142924] border border-[#D4AF37]/30 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-stone-400 focus:outline-none focus:border-[#D4AF37]"
              />
            </div>

            {/* Inquiries Table */}
            <div className="bg-[#142924]/60 border border-[#D4AF37]/25 rounded-3xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#0B1916] border-b border-stone-800 text-stone-400 uppercase text-[10px]">
                    <tr>
                      <th className="py-3.5 px-4">Ref Number</th>
                      <th className="py-3.5 px-4">Client Name & Phone</th>
                      <th className="py-3.5 px-4">Celebration & Date</th>
                      <th className="py-3.5 px-4">Guests</th>
                      <th className="py-3.5 px-4">Estimated Total</th>
                      <th className="py-3.5 px-4">Status</th>
                      <th className="py-3.5 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-800/60">
                    {filteredInquiries.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="text-center py-10 text-stone-400">
                          No inquiries match the current filter or search criteria.
                        </td>
                      </tr>
                    ) : (
                      filteredInquiries.map((inq) => (
                        <tr key={inq.id} className="hover:bg-white/5 transition">
                          <td className="py-3.5 px-4 font-mono font-bold text-amber-200">
                            {inq.refNumber}
                          </td>
                          <td className="py-3.5 px-4">
                            <div className="font-semibold text-white">{inq.clientName}</div>
                            <div className="text-stone-400 text-[11px]">{inq.clientPhone}</div>
                          </td>
                          <td className="py-3.5 px-4">
                            <div className="font-medium text-amber-100">{inq.eventType}</div>
                            <div className="text-stone-400 text-[11px]">{inq.eventDate} ({inq.hallName})</div>
                          </td>
                          <td className="py-3.5 px-4 text-stone-300">{inq.guestCount} Guests</td>
                          <td className="py-3.5 px-4 font-bold text-[#F5E6BE]">
                            {settings?.currencySymbol || 'Rs.'} {inq.estimatedTotal.toLocaleString()}
                          </td>
                          <td className="py-3.5 px-4">
                            <select
                              value={inq.status}
                              onChange={(e) => handleUpdateInquiryStatus(inq.id, e.target.value)}
                              className="bg-[#0B1916] border border-[#D4AF37]/30 rounded-lg px-2.5 py-1 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                            >
                              <option value="New">New</option>
                              <option value="Contacted">Contacted</option>
                              <option value="Confirmed">Confirmed</option>
                              <option value="Cancelled">Cancelled</option>
                            </select>
                          </td>
                          <td className="py-3.5 px-4 text-right space-x-2">
                            <button
                              onClick={() => setSelectedInquiry(inq)}
                              className="p-1.5 rounded-lg bg-[#0B1916] text-[#D4AF37] hover:bg-[#1f3d36] border border-[#D4AF37]/30"
                              title="View Full Booking Breakdown"
                            >
                              <Eye className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteInquiry(inq.id)}
                              className="p-1.5 rounded-lg bg-red-950/60 text-red-300 hover:bg-red-900 border border-red-800"
                              title="Delete Inquiry"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Selected Inquiry Modal */}
            {selectedInquiry && (
              <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
                <div className="bg-[#0B1916] border border-[#D4AF37] rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl relative my-8 max-h-[90vh] overflow-y-auto">
                  <div className="flex items-center justify-between border-b border-stone-800 pb-4">
                    <div>
                      <span className="text-[11px] text-[#D4AF37] font-mono font-bold">
                        {selectedInquiry.refNumber}
                      </span>
                      <h3 className="font-serif text-2xl font-bold text-white mt-0.5">
                        {selectedInquiry.clientName} — {selectedInquiry.eventType}
                      </h3>
                    </div>

                    <button
                      onClick={() => setSelectedInquiry(null)}
                      className="p-2 rounded-lg bg-stone-800 text-stone-300 hover:text-white"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Grid details */}
                  <div className="grid grid-cols-2 gap-4 text-xs">
                    <div className="bg-[#142924] p-3.5 rounded-xl border border-stone-800">
                      <span className="text-stone-400 block text-[10px]">CONTACT PHONE</span>
                      <span className="font-semibold text-white text-sm">{selectedInquiry.clientPhone}</span>
                    </div>
                    <div className="bg-[#142924] p-3.5 rounded-xl border border-stone-800">
                      <span className="text-stone-400 block text-[10px]">EVENT DATE & TIME</span>
                      <span className="font-semibold text-white text-sm">
                        {selectedInquiry.eventDate} ({selectedInquiry.timeSlot})
                      </span>
                    </div>
                    <div className="bg-[#142924] p-3.5 rounded-xl border border-stone-800">
                      <span className="text-stone-400 block text-[10px]">GUEST COUNT</span>
                      <span className="font-semibold text-amber-200 text-sm">{selectedInquiry.guestCount} Persons</span>
                    </div>
                    <div className="bg-[#142924] p-3.5 rounded-xl border border-stone-800">
                      <span className="text-stone-400 block text-[10px]">SELECTED HALL</span>
                      <span className="font-semibold text-white text-sm">{selectedInquiry.hallName}</span>
                    </div>
                  </div>

                  {/* Package info */}
                  <div className="bg-[#142924] p-4 rounded-xl border border-stone-800 text-xs space-y-2">
                    <div className="flex justify-between">
                      <span className="text-stone-400">Stage Decor Theme:</span>
                      <span className="font-medium text-white">{selectedInquiry.decorationName || 'Standard'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-stone-400">Banquet Menu Package:</span>
                      <span className="font-medium text-white">{selectedInquiry.menuName || 'Custom'}</span>
                    </div>
                    {selectedInquiry.selectedAddons && selectedInquiry.selectedAddons.length > 0 && (
                      <div className="flex justify-between">
                        <span className="text-stone-400">Selected VIP Add-ons:</span>
                        <span className="font-medium text-white">{selectedInquiry.selectedAddons.join(', ')}</span>
                      </div>
                    )}
                    {selectedInquiry.additionalNotes && (
                      <div className="pt-2 border-t border-stone-800">
                        <span className="text-stone-400 block mb-1">Special Client Requests:</span>
                        <p className="text-amber-100 italic bg-[#0B1916] p-2.5 rounded-lg border border-stone-800">
                          "{selectedInquiry.additionalNotes}"
                        </p>
                      </div>
                    )}
                    <div className="pt-2 border-t border-stone-800 flex justify-between items-center">
                      <span className="font-bold text-stone-300">Estimated Total:</span>
                      <span className="font-serif text-xl font-bold text-amber-200">
                        {settings?.currencySymbol || 'Rs.'} {selectedInquiry.estimatedTotal.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  {/* WhatsApp Direct Reply Button */}
                  <div className="space-y-3">
                    <a
                      href={`https://wa.me/${selectedInquiry.clientPhone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                        `Assalam-o-Alaikum ${selectedInquiry.clientName}, This is Al-Miraj Grand Marquee Banquet Management regarding your inquiry (Ref: ${selectedInquiry.refNumber}) for ${selectedInquiry.eventType} on ${selectedInquiry.eventDate}. We would be delighted to host your royal celebration!`
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg transition"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Send Direct WhatsApp Confirmation</span>
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: EVENTS MANAGER */}
        {activeTab === 'events' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-serif text-2xl font-bold text-white">Events Showcase</h2>
                <p className="text-xs text-stone-400">
                  Manage real wedding stories, photo galleries, and video highlights displayed on the website.
                </p>
              </div>

              <button
                onClick={() => {
                  setEditingEvent({
                    title: '',
                    category: 'Barat',
                    date: 'November 2026',
                    guestCount: 500,
                    hallName: 'The Imperial Grand Hall',
                    description: '',
                    coverImage: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80',
                    galleryImages: [],
                    featured: true,
                    published: true,
                  });
                  setEventModalOpen(true);
                }}
                className="px-4 py-2 rounded-xl bg-[#D4AF37] text-stone-950 font-bold text-xs flex items-center gap-1.5 shadow-md hover:scale-105 transition"
              >
                <Plus className="w-4 h-4" />
                <span>Add New Event Story</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {events.map((ev) => (
                <div
                  key={ev.id}
                  className="bg-[#142924]/60 border border-[#D4AF37]/25 rounded-2xl overflow-hidden flex flex-col justify-between"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img src={ev.coverImage} alt={ev.title} className="w-full h-full object-cover" />
                    <div className="absolute top-2 left-2 bg-[#0B1916]/80 px-2 py-0.5 rounded text-[10px] font-bold text-[#D4AF37]">
                      {ev.category}
                    </div>
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <h4 className="font-serif text-base font-bold text-white line-clamp-1">{ev.title}</h4>
                      <p className="text-stone-400 text-xs mt-1">{ev.date} • {ev.guestCount} Guests</p>
                      <p className="text-stone-300 text-xs line-clamp-2 mt-2 leading-relaxed">{ev.description}</p>
                    </div>

                    <div className="pt-3 border-t border-stone-800 flex items-center justify-between">
                      <span className="text-[11px] text-amber-200/90 font-mono">{ev.galleryImages.length} Photos</span>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            setEditingEvent(ev);
                            setEventModalOpen(true);
                          }}
                          className="p-1.5 rounded-lg bg-[#0B1916] text-[#D4AF37] hover:bg-[#1f3d36] border border-[#D4AF37]/30"
                          title="Edit Event"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeleteEvent(ev.id)}
                          className="p-1.5 rounded-lg bg-red-950/60 text-red-300 hover:bg-red-900 border border-red-800"
                          title="Delete Event"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Event Add/Edit Modal */}
            {eventModalOpen && editingEvent && (
              <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
                <div className="bg-[#0B1916] border border-[#D4AF37] rounded-3xl max-w-xl w-full p-6 sm:p-8 space-y-5 shadow-2xl relative my-8 max-h-[90vh] overflow-y-auto">
                  <div className="flex items-center justify-between border-b border-stone-800 pb-3">
                    <h3 className="font-serif text-xl font-bold text-white">
                      {editingEvent.id ? 'Edit Event Story' : 'Create New Event Story'}
                    </h3>
                    <button onClick={() => setEventModalOpen(false)} className="text-stone-400 hover:text-white">
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <form onSubmit={handleSaveEvent} className="space-y-4 text-xs">
                    <div className="space-y-1">
                      <label className="block text-stone-300 font-semibold">Event Title *</label>
                      <input
                        type="text"
                        required
                        value={editingEvent.title}
                        onChange={(e) => setEditingEvent({ ...editingEvent, title: e.target.value })}
                        className="w-full bg-[#142924] border border-[#D4AF37]/30 rounded-xl px-3 py-2 text-white"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="block text-stone-300 font-semibold">Category</label>
                        <select
                          value={editingEvent.category}
                          onChange={(e) => setEditingEvent({ ...editingEvent, category: e.target.value as any })}
                          className="w-full bg-[#142924] border border-[#D4AF37]/30 rounded-xl px-3 py-2 text-white"
                        >
                          {['Wedding', 'Barat', 'Walima', 'Mehndi', 'Nikah', 'Engagement', 'Corporate', 'Qawwali & Gala'].map(
                            (c) => (
                              <option key={c} value={c}>{c}</option>
                            )
                          )}
                        </select>
                      </div>

                      <div className="space-y-1">
                        <label className="block text-stone-300 font-semibold">Date</label>
                        <input
                          type="text"
                          value={editingEvent.date}
                          onChange={(e) => setEditingEvent({ ...editingEvent, date: e.target.value })}
                          className="w-full bg-[#142924] border border-[#D4AF37]/30 rounded-xl px-3 py-2 text-white"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="block text-stone-300 font-semibold">Guest Count</label>
                        <input
                          type="number"
                          value={editingEvent.guestCount}
                          onChange={(e) => setEditingEvent({ ...editingEvent, guestCount: Number(e.target.value) })}
                          className="w-full bg-[#142924] border border-[#D4AF37]/30 rounded-xl px-3 py-2 text-white"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="block text-stone-300 font-semibold">Hall / Lawn</label>
                        <input
                          type="text"
                          value={editingEvent.hallName}
                          onChange={(e) => setEditingEvent({ ...editingEvent, hallName: e.target.value })}
                          className="w-full bg-[#142924] border border-[#D4AF37]/30 rounded-xl px-3 py-2 text-white"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="block text-stone-300 font-semibold">Cover Image *</label>
                      <CloudinaryUpload
                        label="Upload Event Photo to Cloudinary"
                        folder="almiraj_marquee/events"
                        onUploadSuccess={(url) => {
                          setEditingEvent((prev) => prev ? { ...prev, coverImage: url } : null);
                          notifySuccess('Cloudinary cover photo set!');
                        }}
                      />
                      <input
                        type="url"
                        required
                        placeholder="Or direct Image URL (e.g. Cloudinary, Unsplash)"
                        value={editingEvent.coverImage}
                        onChange={(e) => setEditingEvent({ ...editingEvent, coverImage: e.target.value })}
                        className="w-full bg-[#142924] border border-[#D4AF37]/30 rounded-xl px-3 py-2 text-white"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="block text-stone-300 font-semibold">Video URL (Optional Youtube/Direct)</label>
                      <input
                        type="url"
                        value={editingEvent.videoUrl || ''}
                        onChange={(e) => setEditingEvent({ ...editingEvent, videoUrl: e.target.value })}
                        className="w-full bg-[#142924] border border-[#D4AF37]/30 rounded-xl px-3 py-2 text-white"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="block text-stone-300 font-semibold">Story Description</label>
                      <textarea
                        rows={3}
                        value={editingEvent.description}
                        onChange={(e) => setEditingEvent({ ...editingEvent, description: e.target.value })}
                        className="w-full bg-[#142924] border border-[#D4AF37]/30 rounded-xl px-3 py-2 text-white"
                      />
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={isSaving}
                        className="w-full py-3 rounded-xl bg-[#D4AF37] text-stone-950 font-bold text-xs"
                      >
                        {isSaving ? 'Saving...' : 'Save Event Story'}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 4: DECORATIONS & STAGES MANAGER */}
        {activeTab === 'decorations' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-serif text-2xl font-bold text-white">Stages & Decor Themes</h2>
                <p className="text-xs text-stone-400">
                  Add and modify stage decor catalogs and pricing for the interactive event planner.
                </p>
              </div>

              <button
                onClick={() => {
                  setEditingDecor({
                    name: '',
                    category: 'Stage',
                    description: '',
                    price: 200000,
                    images: ['https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=80'],
                    features: ['Royal stage setup', 'Fresh imported floral canopy', 'Luxury sofa seating'],
                    active: true,
                    featured: true,
                  });
                  setDecorModalOpen(true);
                }}
                className="px-4 py-2 rounded-xl bg-[#D4AF37] text-stone-950 font-bold text-xs flex items-center gap-1.5 shadow-md hover:scale-105 transition"
              >
                <Plus className="w-4 h-4" />
                <span>Add New Decor Theme</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {decorations.map((d) => (
                <div
                  key={d.id}
                  className="bg-[#142924]/60 border border-[#D4AF37]/25 rounded-2xl overflow-hidden flex flex-col justify-between"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img src={d.images[0]} alt={d.name} className="w-full h-full object-cover" />
                    <div className="absolute top-2 left-2 bg-[#0B1916]/80 px-2 py-0.5 rounded text-[10px] font-bold text-[#D4AF37]">
                      {d.category}
                    </div>
                    <div className="absolute bottom-2 right-2 bg-[#0B1916]/90 px-2.5 py-1 rounded text-xs font-bold text-amber-200">
                      {settings?.currencySymbol || 'Rs.'} {d.price.toLocaleString()}
                    </div>
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <h4 className="font-serif text-base font-bold text-white">{d.name}</h4>
                      <p className="text-stone-300 text-xs line-clamp-2 mt-1 leading-relaxed">{d.description}</p>
                    </div>

                    <div className="pt-3 border-t border-stone-800 flex items-center justify-between">
                      <span className="text-[11px] text-stone-400">{d.features.length} Features included</span>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            setEditingDecor(d);
                            setDecorModalOpen(true);
                          }}
                          className="p-1.5 rounded-lg bg-[#0B1916] text-[#D4AF37] hover:bg-[#1f3d36] border border-[#D4AF37]/30"
                          title="Edit Theme"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeleteDecor(d.id)}
                          className="p-1.5 rounded-lg bg-red-950/60 text-red-300 hover:bg-red-900 border border-red-800"
                          title="Delete Theme"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Decor Modal */}
            {decorModalOpen && editingDecor && (
              <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
                <div className="bg-[#0B1916] border border-[#D4AF37] rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-5 shadow-2xl relative my-8 max-h-[90vh] overflow-y-auto">
                  <div className="flex items-center justify-between border-b border-stone-800 pb-3">
                    <h3 className="font-serif text-xl font-bold text-white">
                      {editingDecor.id ? 'Edit Decor Theme' : 'Create New Decor Theme'}
                    </h3>
                    <button onClick={() => setDecorModalOpen(false)} className="text-stone-400 hover:text-white">
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <form onSubmit={handleSaveDecor} className="space-y-4 text-xs">
                    <div className="space-y-1">
                      <label className="block text-stone-300 font-semibold">Theme Name *</label>
                      <input
                        type="text"
                        required
                        value={editingDecor.name}
                        onChange={(e) => setEditingDecor({ ...editingDecor, name: e.target.value })}
                        className="w-full bg-[#142924] border border-[#D4AF37]/30 rounded-xl px-3 py-2 text-white"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="block text-stone-300 font-semibold">Category</label>
                        <select
                          value={editingDecor.category}
                          onChange={(e) => setEditingDecor({ ...editingDecor, category: e.target.value as any })}
                          className="w-full bg-[#142924] border border-[#D4AF37]/30 rounded-xl px-3 py-2 text-white"
                        >
                          {['Stage', 'Entrance', 'Floral Tunnel', 'Tables & Seating', 'Ambient Lighting', 'Traditional Royal', 'Modern Luxury'].map(
                            (c) => (
                              <option key={c} value={c}>{c}</option>
                            )
                          )}
                        </select>
                      </div>

                      <div className="space-y-1">
                        <label className="block text-stone-300 font-semibold">Price (PKR)</label>
                        <input
                          type="number"
                          value={editingDecor.price}
                          onChange={(e) => setEditingDecor({ ...editingDecor, price: Number(e.target.value) })}
                          className="w-full bg-[#142924] border border-[#D4AF37]/30 rounded-xl px-3 py-2 text-white"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="block text-stone-300 font-semibold">Primary Image *</label>
                      <CloudinaryUpload
                        label="Upload Theme Stage Image to Cloudinary"
                        folder="almiraj_marquee/decor"
                        onUploadSuccess={(url) => {
                          setEditingDecor((prev) => prev ? { ...prev, images: [url] } : null);
                          notifySuccess('Cloudinary stage photo set!');
                        }}
                      />
                      <input
                        type="url"
                        required
                        placeholder="Or direct Image URL"
                        value={editingDecor.images?.[0] || ''}
                        onChange={(e) => setEditingDecor({ ...editingDecor, images: [e.target.value] })}
                        className="w-full bg-[#142924] border border-[#D4AF37]/30 rounded-xl px-3 py-2 text-white"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="block text-stone-300 font-semibold">Description</label>
                      <textarea
                        rows={3}
                        value={editingDecor.description}
                        onChange={(e) => setEditingDecor({ ...editingDecor, description: e.target.value })}
                        className="w-full bg-[#142924] border border-[#D4AF37]/30 rounded-xl px-3 py-2 text-white"
                      />
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={isSaving}
                        className="w-full py-3 rounded-xl bg-[#D4AF37] text-stone-950 font-bold text-xs"
                      >
                        {isSaving ? 'Saving...' : 'Save Theme'}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 5: BANQUET MENUS MANAGER */}
        {activeTab === 'menus' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-serif text-2xl font-bold text-white">Banquet Menus</h2>
                <p className="text-xs text-stone-400">
                  Configure royal per-head menu packages, included courses, and dish selections.
                </p>
              </div>

              <button
                onClick={() => {
                  setEditingMenu({
                    name: '',
                    tagline: 'Grand Culinary Excellence',
                    pricePerPerson: 3200,
                    minGuests: 250,
                    description: '',
                    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80',
                    isPopular: false,
                    active: true,
                  });
                  setMenuModalOpen(true);
                }}
                className="px-4 py-2 rounded-xl bg-[#D4AF37] text-stone-950 font-bold text-xs flex items-center gap-1.5 shadow-md hover:scale-105 transition"
              >
                <Plus className="w-4 h-4" />
                <span>Add New Menu Package</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {menus.map((m) => (
                <div
                  key={m.id}
                  className="bg-[#142924]/60 border border-[#D4AF37]/25 rounded-2xl overflow-hidden flex flex-col justify-between"
                >
                  <div className="relative h-44 overflow-hidden">
                    <img src={m.image} alt={m.name} className="w-full h-full object-cover" />
                    <div className="absolute bottom-2 left-2 bg-[#0B1916]/90 px-3 py-1 rounded text-xs font-bold text-amber-200">
                      {settings?.currencySymbol || 'Rs.'} {m.pricePerPerson.toLocaleString()} / head
                    </div>
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <h4 className="font-serif text-base font-bold text-white">{m.name}</h4>
                      <p className="text-stone-400 text-xs italic">{m.tagline}</p>
                      <p className="text-stone-300 text-xs line-clamp-2 mt-2 leading-relaxed">{m.description}</p>
                    </div>

                    <div className="pt-3 border-t border-stone-800 flex items-center justify-between">
                      <span className="text-[11px] text-stone-400">{m.categories?.length || 0} Course categories</span>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            setEditingMenu(m);
                            setMenuModalOpen(true);
                          }}
                          className="p-1.5 rounded-lg bg-[#0B1916] text-[#D4AF37] hover:bg-[#1f3d36] border border-[#D4AF37]/30"
                          title="Edit Menu"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeleteMenu(m.id)}
                          className="p-1.5 rounded-lg bg-red-950/60 text-red-300 hover:bg-red-900 border border-red-800"
                          title="Delete Menu"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Menu Modal */}
            {menuModalOpen && editingMenu && (
              <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
                <div className="bg-[#0B1916] border border-[#D4AF37] rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-5 shadow-2xl relative my-8 max-h-[90vh] overflow-y-auto">
                  <div className="flex items-center justify-between border-b border-stone-800 pb-3">
                    <h3 className="font-serif text-xl font-bold text-white">
                      {editingMenu.id ? 'Edit Menu Package' : 'Create Menu Package'}
                    </h3>
                    <button onClick={() => setMenuModalOpen(false)} className="text-stone-400 hover:text-white">
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <form onSubmit={handleSaveMenu} className="space-y-4 text-xs">
                    <div className="space-y-1">
                      <label className="block text-stone-300 font-semibold">Package Name *</label>
                      <input
                        type="text"
                        required
                        value={editingMenu.name}
                        onChange={(e) => setEditingMenu({ ...editingMenu, name: e.target.value })}
                        className="w-full bg-[#142924] border border-[#D4AF37]/30 rounded-xl px-3 py-2 text-white"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="block text-stone-300 font-semibold">Price Per Person (PKR) *</label>
                        <input
                          type="number"
                          required
                          value={editingMenu.pricePerPerson}
                          onChange={(e) => setEditingMenu({ ...editingMenu, pricePerPerson: Number(e.target.value) })}
                          className="w-full bg-[#142924] border border-[#D4AF37]/30 rounded-xl px-3 py-2 text-white"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="block text-stone-300 font-semibold">Minimum Guests</label>
                        <input
                          type="number"
                          value={editingMenu.minGuests || 200}
                          onChange={(e) => setEditingMenu({ ...editingMenu, minGuests: Number(e.target.value) })}
                          className="w-full bg-[#142924] border border-[#D4AF37]/30 rounded-xl px-3 py-2 text-white"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="block text-stone-300 font-semibold">Tagline / Subtitle</label>
                      <input
                        type="text"
                        value={editingMenu.tagline}
                        onChange={(e) => setEditingMenu({ ...editingMenu, tagline: e.target.value })}
                        className="w-full bg-[#142924] border border-[#D4AF37]/30 rounded-xl px-3 py-2 text-white"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="block text-stone-300 font-semibold">Cover Image</label>
                      <CloudinaryUpload
                        label="Upload Banquet Dish / Package Photo"
                        folder="almiraj_marquee/menus"
                        onUploadSuccess={(url) => {
                          setEditingMenu((prev) => prev ? { ...prev, image: url } : null);
                          notifySuccess('Cloudinary menu photo set!');
                        }}
                      />
                      <input
                        type="url"
                        placeholder="Or direct Image URL"
                        value={editingMenu.image}
                        onChange={(e) => setEditingMenu({ ...editingMenu, image: e.target.value })}
                        className="w-full bg-[#142924] border border-[#D4AF37]/30 rounded-xl px-3 py-2 text-white"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="block text-stone-300 font-semibold">Description</label>
                      <textarea
                        rows={3}
                        value={editingMenu.description}
                        onChange={(e) => setEditingMenu({ ...editingMenu, description: e.target.value })}
                        className="w-full bg-[#142924] border border-[#D4AF37]/30 rounded-xl px-3 py-2 text-white"
                      />
                    </div>

                    <div className="flex items-center gap-2 pt-1">
                      <input
                        type="checkbox"
                        id="isPop"
                        checked={editingMenu.isPopular || false}
                        onChange={(e) => setEditingMenu({ ...editingMenu, isPopular: e.target.checked })}
                        className="rounded accent-[#D4AF37]"
                      />
                      <label htmlFor="isPop" className="text-stone-300">Feature as "Most Popular Wedding Package"</label>
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={isSaving}
                        className="w-full py-3 rounded-xl bg-[#D4AF37] text-stone-950 font-bold text-xs"
                      >
                        {isSaving ? 'Saving...' : 'Save Banquet Menu'}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 6: MEDIA MANAGER */}
        {activeTab === 'media' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-serif text-2xl font-bold text-white">Media & Video Gallery</h2>
                <p className="text-xs text-stone-400">
                  Upload photos and videos for the public visual gallery and event reels via Cloudinary CDN or custom URLs.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setMediaModalOpen(true)}
                  className="px-4 py-2 rounded-xl bg-[#D4AF37] text-stone-950 font-bold text-xs flex items-center gap-1.5 shadow-md hover:scale-105 transition"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Media Item</span>
                </button>
              </div>
            </div>

            {/* Direct Quick Cloudinary Upload Box */}
            <div className="bg-[#142924]/60 border border-[#D4AF37]/30 rounded-3xl p-5">
              <div className="mb-3">
                <h3 className="font-serif text-base font-bold text-white flex items-center gap-2">
                  <UploadCloud className="w-4 h-4 text-[#D4AF37]" />
                  <span>Quick Cloudinary Photo Uploader</span>
                </h3>
                <p className="text-[11px] text-stone-400">
                  Drop high-definition photos here to instantly upload to your Cloudinary media cloud and register them in the gallery.
                </p>
              </div>
              <CloudinaryUpload
                folder="almiraj_marquee/gallery"
                category="Gallery"
                showSaveToGalleryOption={true}
                label="Select Photo to Upload directly to Cloudinary"
                onUploadSuccess={async (url, mediaItem) => {
                  notifySuccess('Photo uploaded to Cloudinary successfully!');
                  await refreshAllData();
                }}
              />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {media.map((item) => (
                <div key={item.id} className="relative h-44 rounded-xl overflow-hidden border border-stone-800 group">
                  <img src={item.url} alt={item.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition flex flex-col justify-between p-3">
                    <span className="text-[10px] font-bold text-[#D4AF37] uppercase">{item.category}</span>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-white font-serif truncate">{item.title}</span>
                      <button
                        onClick={() => handleDeleteMedia(item.id)}
                        className="p-1 rounded bg-red-950 text-red-300 hover:bg-red-900"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Media Modal */}
            {mediaModalOpen && (
              <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
                <div className="bg-[#0B1916] border border-[#D4AF37] rounded-3xl max-w-lg w-full p-6 space-y-4 shadow-2xl relative max-h-[90vh] overflow-y-auto">
                  <div className="flex items-center justify-between border-b border-stone-800 pb-3">
                    <h3 className="font-serif text-lg font-bold text-white">Add New Media</h3>
                    <button onClick={() => setMediaModalOpen(false)} className="text-stone-400 hover:text-white">
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="space-y-4">
                    <CloudinaryUpload
                      label="Upload via Cloudinary (Recommended)"
                      folder="almiraj_marquee/gallery"
                      category={newMedia.category}
                      onUploadSuccess={(url) => {
                        setNewMedia((prev) => ({ ...prev, url }));
                        notifySuccess('Cloudinary URL populated!');
                      }}
                    />

                    <div className="relative flex py-1 items-center">
                      <div className="flex-grow border-t border-stone-800"></div>
                      <span className="flex-shrink mx-3 text-stone-400 text-[10px] uppercase font-bold tracking-wider">or provide details manually</span>
                      <div className="flex-grow border-t border-stone-800"></div>
                    </div>

                    <form onSubmit={handleAddMedia} className="space-y-4 text-xs">
                      <div className="space-y-1">
                        <label className="block text-stone-300 font-semibold">Title</label>
                        <input
                          type="text"
                          required
                          value={newMedia.title}
                          onChange={(e) => setNewMedia({ ...newMedia, title: e.target.value })}
                          className="w-full bg-[#142924] border border-[#D4AF37]/30 rounded-xl px-3 py-2 text-white"
                          placeholder="e.g., Grand Chandelier Barat Stage"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="block text-stone-300 font-semibold">Image or Video URL *</label>
                        <input
                          type="url"
                          required
                          value={newMedia.url}
                          onChange={(e) => setNewMedia({ ...newMedia, url: e.target.value })}
                          className="w-full bg-[#142924] border border-[#D4AF37]/30 rounded-xl px-3 py-2 text-white"
                          placeholder="https://res.cloudinary.com/..."
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="block text-stone-300 font-semibold">Media Type</label>
                          <select
                            value={newMedia.type}
                            onChange={(e) => setNewMedia({ ...newMedia, type: e.target.value as any })}
                            className="w-full bg-[#142924] border border-[#D4AF37]/30 rounded-xl px-3 py-2 text-white"
                          >
                            <option value="image">Photo / Image</option>
                            <option value="video">Video Reel</option>
                          </select>
                        </div>

                        <div className="space-y-1">
                          <label className="block text-stone-300 font-semibold">Category</label>
                          <select
                            value={newMedia.category}
                            onChange={(e) => setNewMedia({ ...newMedia, category: e.target.value })}
                            className="w-full bg-[#142924] border border-[#D4AF37]/30 rounded-xl px-3 py-2 text-white"
                          >
                            <option value="Grand Ballroom">Grand Ballroom</option>
                            <option value="Stage Decor">Stage Decor</option>
                            <option value="Culinary & Buffet">Culinary & Buffet</option>
                            <option value="Entrance & Tunnel">Entrance & Tunnel</option>
                            <option value="Bridal Suite">Bridal Suite</option>
                            <option value="Night Lights">Night Lights</option>
                          </select>
                        </div>
                      </div>

                      <div className="pt-2">
                        <button
                          type="submit"
                          disabled={isSaving || !newMedia.url}
                          className="w-full py-3 rounded-xl bg-[#D4AF37] text-stone-950 font-bold text-xs hover:bg-[#c29f2e] transition disabled:opacity-50"
                        >
                          {isSaving ? 'Saving...' : 'Save Media Asset'}
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 7: TESTIMONIALS MANAGER */}
        {activeTab === 'testimonials' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-serif text-2xl font-bold text-white">Client Reviews & Testimonials</h2>
                <p className="text-xs text-stone-400">
                  Manage published testimonials from families and event hosts.
                </p>
              </div>

              <button
                onClick={() => {
                  setEditingTestimonial({
                    clientName: '',
                    eventTitle: 'Barat Ceremony',
                    rating: 5,
                    comment: '',
                    published: true,
                  });
                  setTestimonialModalOpen(true);
                }}
                className="px-4 py-2 rounded-xl bg-[#D4AF37] text-stone-950 font-bold text-xs flex items-center gap-1.5 shadow-md hover:scale-105 transition"
              >
                <Plus className="w-4 h-4" />
                <span>Add Review</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {testimonials.map((t) => (
                <div
                  key={t.id}
                  className="bg-[#142924]/60 border border-[#D4AF37]/25 rounded-2xl p-5 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-1 text-[#D4AF37]">
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-[#D4AF37]" />
                      ))}
                    </div>
                    <p className="text-xs text-stone-300 italic leading-relaxed">"{t.comment}"</p>
                  </div>

                  <div className="pt-3 border-t border-stone-800 flex items-center justify-between">
                    <div>
                      <div className="text-xs font-bold text-white">{t.clientName}</div>
                      <div className="text-[10px] text-[#D4AF37]">{t.eventTitle}</div>
                    </div>

                    <button
                      onClick={() => handleDeleteTestimonial(t.id)}
                      className="p-1.5 rounded-lg bg-red-950/60 text-red-300 hover:bg-red-900 border border-red-800"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Testimonial Modal */}
            {testimonialModalOpen && editingTestimonial && (
              <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
                <div className="bg-[#0B1916] border border-[#D4AF37] rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl relative">
                  <div className="flex items-center justify-between border-b border-stone-800 pb-3">
                    <h3 className="font-serif text-lg font-bold text-white">Add / Edit Review</h3>
                    <button onClick={() => setTestimonialModalOpen(false)} className="text-stone-400 hover:text-white">
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <form onSubmit={handleSaveTestimonial} className="space-y-4 text-xs">
                    <div className="space-y-1">
                      <label className="block text-stone-300 font-semibold">Client Name *</label>
                      <input
                        type="text"
                        required
                        value={editingTestimonial.clientName}
                        onChange={(e) => setEditingTestimonial({ ...editingTestimonial, clientName: e.target.value })}
                        className="w-full bg-[#142924] border border-[#D4AF37]/30 rounded-xl px-3 py-2 text-white"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="block text-stone-300 font-semibold">Event Title / Description</label>
                      <input
                        type="text"
                        value={editingTestimonial.eventTitle}
                        onChange={(e) => setEditingTestimonial({ ...editingTestimonial, eventTitle: e.target.value })}
                        className="w-full bg-[#142924] border border-[#D4AF37]/30 rounded-xl px-3 py-2 text-white"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="block text-stone-300 font-semibold">Rating (1 to 5)</label>
                      <input
                        type="number"
                        min={1}
                        max={5}
                        value={editingTestimonial.rating || 5}
                        onChange={(e) => setEditingTestimonial({ ...editingTestimonial, rating: Number(e.target.value) })}
                        className="w-full bg-[#142924] border border-[#D4AF37]/30 rounded-xl px-3 py-2 text-white"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="block text-stone-300 font-semibold">Comment / Review Text *</label>
                      <textarea
                        rows={3}
                        required
                        value={editingTestimonial.comment}
                        onChange={(e) => setEditingTestimonial({ ...editingTestimonial, comment: e.target.value })}
                        className="w-full bg-[#142924] border border-[#D4AF37]/30 rounded-xl px-3 py-2 text-white"
                      />
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={isSaving}
                        className="w-full py-3 rounded-xl bg-[#D4AF37] text-stone-950 font-bold text-xs"
                      >
                        {isSaving ? 'Saving...' : 'Save Review'}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 8: VENUE SETTINGS */}
        {activeTab === 'settings' && (
          <div className="bg-[#142924]/70 border border-[#D4AF37]/30 rounded-3xl p-6 sm:p-10 space-y-6 animate-in fade-in duration-300">
            <div className="border-b border-stone-800 pb-4">
              <h2 className="font-serif text-2xl font-bold text-white">Banquet & Venue Global Settings</h2>
              <p className="text-xs text-stone-400">
                Update business name, WhatsApp hotline number, phone lines, address, and taxation rates.
              </p>
            </div>

            <form onSubmit={handleSaveSettings} className="space-y-6 text-xs sm:text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-stone-300 font-semibold">Venue Brand Name</label>
                  <input
                    type="text"
                    value={venueSettingsForm.venueName || ''}
                    onChange={(e) => setVenueSettingsForm({ ...venueSettingsForm, venueName: e.target.value })}
                    className="w-full bg-[#0B1916] border border-[#D4AF37]/30 rounded-xl px-4 py-2.5 text-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-stone-300 font-semibold">Tagline / Motto</label>
                  <input
                    type="text"
                    value={venueSettingsForm.tagline || ''}
                    onChange={(e) => setVenueSettingsForm({ ...venueSettingsForm, tagline: e.target.value })}
                    className="w-full bg-[#0B1916] border border-[#D4AF37]/30 rounded-xl px-4 py-2.5 text-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-stone-300 font-semibold">Direct WhatsApp Desk Number</label>
                  <input
                    type="text"
                    value={venueSettingsForm.whatsappNumber || ''}
                    onChange={(e) => setVenueSettingsForm({ ...venueSettingsForm, whatsappNumber: e.target.value })}
                    className="w-full bg-[#0B1916] border border-[#D4AF37]/30 rounded-xl px-4 py-2.5 text-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-stone-300 font-semibold">Office Landline / Phone</label>
                  <input
                    type="text"
                    value={venueSettingsForm.contactPhone || ''}
                    onChange={(e) => setVenueSettingsForm({ ...venueSettingsForm, contactPhone: e.target.value })}
                    className="w-full bg-[#0B1916] border border-[#D4AF37]/30 rounded-xl px-4 py-2.5 text-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-stone-300 font-semibold">Contact Email</label>
                  <input
                    type="email"
                    value={venueSettingsForm.contactEmail || ''}
                    onChange={(e) => setVenueSettingsForm({ ...venueSettingsForm, contactEmail: e.target.value })}
                    className="w-full bg-[#0B1916] border border-[#D4AF37]/30 rounded-xl px-4 py-2.5 text-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-stone-300 font-semibold">Govt Sales Tax Rate (%)</label>
                  <input
                    type="number"
                    value={venueSettingsForm.taxRatePercentage || 5}
                    onChange={(e) => setVenueSettingsForm({ ...venueSettingsForm, taxRatePercentage: Number(e.target.value) })}
                    className="w-full bg-[#0B1916] border border-[#D4AF37]/30 rounded-xl px-4 py-2.5 text-white"
                  />
                </div>

                <div className="sm:col-span-2 space-y-1.5">
                  <label className="block text-stone-300 font-semibold">Physical Address</label>
                  <input
                    type="text"
                    value={venueSettingsForm.address || ''}
                    onChange={(e) => setVenueSettingsForm({ ...venueSettingsForm, address: e.target.value })}
                    className="w-full bg-[#0B1916] border border-[#D4AF37]/30 rounded-xl px-4 py-2.5 text-white"
                  />
                </div>

                <div className="sm:col-span-2 space-y-1.5">
                  <label className="block text-stone-300 font-semibold">About Text / Introduction</label>
                  <textarea
                    rows={3}
                    value={venueSettingsForm.aboutText || ''}
                    onChange={(e) => setVenueSettingsForm({ ...venueSettingsForm, aboutText: e.target.value })}
                    className="w-full bg-[#0B1916] border border-[#D4AF37]/30 rounded-xl px-4 py-2.5 text-white"
                  />
                </div>

                {/* Cloudinary CDN Settings Box */}
                <div className="sm:col-span-2 bg-[#0B1916] border border-[#D4AF37]/40 rounded-2xl p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-[#D4AF37]/20 flex items-center justify-center text-[#D4AF37]">
                        <UploadCloud className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-white text-sm">Cloudinary Media CDN Integration</h4>
                        <p className="text-stone-400 text-[11px]">
                          Configure Cloudinary credentials for instant media storage and auto-optimization.
                        </p>
                      </div>
                    </div>

                    <div className="px-2.5 py-1 rounded-full bg-emerald-950/80 border border-emerald-700/60 text-emerald-300 text-[10px] font-bold flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                      <span>Cloudinary API Active</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    <div className="space-y-1">
                      <label className="block text-stone-300 font-semibold">Cloud Name</label>
                      <input
                        type="text"
                        placeholder="e.g. almiraj-marquees"
                        value={venueSettingsForm.cloudinaryCloudName || ''}
                        onChange={(e) => setVenueSettingsForm({ ...venueSettingsForm, cloudinaryCloudName: e.target.value })}
                        className="w-full bg-[#142924] border border-[#D4AF37]/30 rounded-xl px-3 py-2 text-white"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="block text-stone-300 font-semibold">API Key</label>
                      <input
                        type="text"
                        placeholder="15-digit API Key"
                        value={venueSettingsForm.cloudinaryApiKey || ''}
                        onChange={(e) => setVenueSettingsForm({ ...venueSettingsForm, cloudinaryApiKey: e.target.value })}
                        className="w-full bg-[#142924] border border-[#D4AF37]/30 rounded-xl px-3 py-2 text-white"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="block text-stone-300 font-semibold">Upload Preset</label>
                      <input
                        type="text"
                        placeholder="e.g. almiraj_marquee"
                        value={venueSettingsForm.cloudinaryUploadPreset || ''}
                        onChange={(e) => setVenueSettingsForm({ ...venueSettingsForm, cloudinaryUploadPreset: e.target.value })}
                        className="w-full bg-[#142924] border border-[#D4AF37]/30 rounded-xl px-3 py-2 text-white"
                      />
                    </div>
                  </div>
                  <p className="text-[11px] text-stone-400">
                    💡 Tip: Server-side secret signing also automatically reads <code className="text-amber-300">CLOUDINARY_API_SECRET</code> from your container environment variables for high-security media uploads.
                  </p>
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  type="submit"
                  disabled={isSaving}
                  className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#B89332] text-[#0B1916] font-bold text-xs shadow-lg hover:scale-102 transition"
                >
                  {isSaving ? 'Saving Changes...' : 'Save Global Settings'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* TAB 9: PROFILE & CREDENTIALS */}
        {activeTab === 'profile' && (
          <div className="bg-[#142924]/70 border border-[#D4AF37]/30 rounded-3xl p-6 sm:p-10 space-y-6 max-w-xl mx-auto animate-in fade-in duration-300">
            <div className="border-b border-stone-800 pb-4">
              <h2 className="font-serif text-2xl font-bold text-white">Administrator Credentials</h2>
              <p className="text-xs text-stone-400">
                Update administrative access name, email and secret security password.
              </p>
            </div>

            <form onSubmit={handleSaveProfile} className="space-y-4 text-xs sm:text-sm">
              <div className="space-y-1.5">
                <label className="block text-stone-300 font-semibold">Coordinator Name</label>
                <input
                  type="text"
                  required
                  value={profileName}
                  onChange={(e) => setProfileName(e.target.value)}
                  className="w-full bg-[#0B1916] border border-[#D4AF37]/30 rounded-xl px-4 py-2.5 text-white"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-stone-300 font-semibold">Admin Username / Email</label>
                <input
                  type="text"
                  required
                  value={profileEmail}
                  onChange={(e) => setProfileEmail(e.target.value)}
                  className="w-full bg-[#0B1916] border border-[#D4AF37]/30 rounded-xl px-4 py-2.5 text-white"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-stone-300 font-semibold">New Password (Leave blank to keep unchanged)</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full bg-[#0B1916] border border-[#D4AF37]/30 rounded-xl px-4 py-2.5 text-white"
                />
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isSaving}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#B89332] text-[#0B1916] font-bold text-xs shadow-lg hover:scale-102 transition"
                >
                  {isSaving ? 'Updating Profile...' : 'Save Profile Changes'}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

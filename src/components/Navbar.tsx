import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Crown,
  Calendar,
  Sparkles,
  Utensils,
  Camera,
  Phone,
  MessageCircle,
  Shield,
  Menu as MenuIcon,
  X,
  Search,
  ChevronRight,
  Calculator,
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const {
    currentView,
    setCurrentView,
    settings,
    adminUser,
    planner,
    calculatedSummary,
  } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home', icon: Crown },
    { id: 'events', label: 'Events Showcase', icon: Calendar },
    { id: 'decorations', label: 'Decor & Stages', icon: Sparkles },
    { id: 'menus', label: 'Banquet Menus', icon: Utensils },
    { id: 'planner', label: 'Event Planner', icon: Calculator, badge: true },
    { id: 'gallery', label: 'Gallery', icon: Camera },
    { id: 'track-inquiry', label: 'Track Booking', icon: Search },
    { id: 'contact', label: 'Contact', icon: Phone },
  ];

  const handleNavClick = (viewId: any) => {
    setCurrentView(viewId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cleanWhatsapp = (settings?.whatsappNumber || '+923001234567').replace(/[^0-9]/g, '');

  return (
    <header className="sticky top-0 z-50 bg-[#0B1916]/95 backdrop-blur-md border-b border-[#D4AF37]/20 text-white shadow-xl transition-all">
      {/* Top Luxury Announcement Bar */}
      <div className="bg-gradient-to-r from-[#142924] via-[#0B1916] to-[#142924] border-b border-[#D4AF37]/15 py-1.5 px-4 text-xs">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3 text-amber-200/90">
            <span className="inline-flex items-center gap-1 font-medium tracking-wide">
              <Crown className="w-3.5 h-3.5 text-[#D4AF37]" />
              {settings?.venueName || 'Al-Miraj Grand Marquee'}
            </span>
            <span className="hidden sm:inline text-amber-200/40">|</span>
            <span className="hidden sm:inline text-stone-300">
              {settings?.tagline || 'Where Royal Traditions Meet Modern Opulence'}
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <a
              href={`https://wa.me/${cleanWhatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="hidden md:flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 font-medium transition"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp: {settings?.whatsappNumber || '+92 300 1234567'}</span>
            </a>

            {adminUser ? (
              <button
                onClick={() => handleNavClick('admin-dashboard')}
                className="flex items-center gap-1 bg-[#D4AF37]/20 hover:bg-[#D4AF37]/30 text-[#F5E6BE] px-2.5 py-0.5 rounded text-xs font-semibold border border-[#D4AF37]/40 transition"
              >
                <Shield className="w-3 h-3 text-[#D4AF37]" />
                Admin CMS
              </button>
            ) : (
              <button
                onClick={() => handleNavClick('admin-login')}
                className="text-stone-400 hover:text-amber-200 transition text-[11px] font-medium flex items-center gap-1"
              >
                <Shield className="w-3 h-3 text-stone-400" />
                Staff Portal
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 text-left group"
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#D4AF37] to-[#8C6D23] p-[2px] shadow-lg shadow-amber-900/30 group-hover:scale-105 transition-transform duration-300">
              <div className="w-full h-full bg-[#0B1916] rounded-[10px] flex items-center justify-center">
                <Crown className="w-6 h-6 text-[#D4AF37]" />
              </div>
            </div>
            <div>
              <span className="block font-serif text-xl sm:text-2xl font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-[#F5E6BE] to-[#D4AF37]">
                AL-MIRAJ
              </span>
              <span className="block text-[10px] tracking-[0.25em] uppercase text-[#D4AF37]/80 font-medium -mt-1">
                Grand Marquee & Palace
              </span>
            </div>
          </button>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => {
              const isActive = currentView === link.id;
              const Icon = link.icon;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`relative px-3 py-2 rounded-lg text-xs xl:text-sm font-medium tracking-wide transition-all flex items-center gap-1.5 ${
                    isActive
                      ? 'text-[#F5E6BE] bg-[#142924] border border-[#D4AF37]/40 shadow-inner'
                      : 'text-stone-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-[#D4AF37]' : 'text-stone-400'}`} />
                  {link.label}
                  {link.badge && (
                    <span className="bg-gradient-to-r from-[#D4AF37] to-[#B38F2D] text-stone-950 text-[10px] font-bold px-1.5 py-0.2 rounded-full uppercase tracking-wider animate-pulse">
                      Live
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={() => handleNavClick('planner')}
              className="group relative inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#E6C665] to-[#B89332] text-[#0B1916] text-xs sm:text-sm font-bold tracking-wide shadow-lg shadow-amber-900/40 hover:shadow-amber-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <Calculator className="w-4 h-4 text-[#0B1916]" />
              <span>Plan Event</span>
              <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => handleNavClick('planner')}
              className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-[#D4AF37] to-[#B89332] text-[#0B1916] text-xs font-bold"
            >
              Plan
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-[#142924] border border-[#D4AF37]/30 text-stone-300 hover:text-white focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6 text-[#D4AF37]" /> : <MenuIcon className="w-6 h-6 text-[#D4AF37]" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Dropdown Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0B1916] border-b border-[#D4AF37]/30 px-4 pt-2 pb-6 space-y-1 shadow-2xl animate-in slide-in-from-top duration-200">
          <div className="grid grid-cols-1 gap-1">
            {navLinks.map((link) => {
              const isActive = currentView === link.id;
              const Icon = link.icon;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition ${
                    isActive
                      ? 'bg-[#142924] text-[#F5E6BE] border border-[#D4AF37]/40 font-semibold'
                      : 'text-stone-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-5 h-5 ${isActive ? 'text-[#D4AF37]' : 'text-stone-400'}`} />
                    <span>{link.label}</span>
                  </div>
                  {link.badge && (
                    <span className="bg-[#D4AF37] text-stone-950 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                      Estimator
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="pt-4 border-t border-stone-800 flex flex-col gap-2">
            <a
              href={`https://wa.me/${cleanWhatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-700/80 hover:bg-emerald-700 text-white font-semibold text-sm transition"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Contact on WhatsApp</span>
            </a>

            {adminUser ? (
              <button
                onClick={() => handleNavClick('admin-dashboard')}
                className="w-full py-2.5 rounded-xl bg-[#D4AF37]/20 border border-[#D4AF37]/50 text-amber-200 font-semibold text-sm"
              >
                Access Admin CMS
              </button>
            ) : (
              <button
                onClick={() => handleNavClick('admin-login')}
                className="w-full py-2 text-stone-400 hover:text-stone-200 text-xs font-medium"
              >
                Banquet Coordinator Sign In
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

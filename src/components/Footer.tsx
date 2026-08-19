import React from 'react';
import { useApp } from '../context/AppContext';
import {
  Crown,
  MapPin,
  Phone,
  Mail,
  Clock,
  Instagram,
  Facebook,
  MessageCircle,
  Shield,
  Heart,
  Sparkles,
} from 'lucide-react';

export const Footer: React.FC = () => {
  const { settings, setCurrentView } = useApp();

  const cleanWhatsapp = (settings?.whatsappNumber || '+923001234567').replace(/[^0-9]/g, '');

  return (
    <footer className="bg-[#07110F] text-stone-300 border-t border-[#D4AF37]/20 relative overflow-hidden">
      {/* Decorative Gold Accent Top Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Col 1: Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#D4AF37] to-[#8C6D23] p-[1.5px] flex items-center justify-center">
                <div className="w-full h-full bg-[#0B1916] rounded-[7px] flex items-center justify-center">
                  <Crown className="w-5 h-5 text-[#D4AF37]" />
                </div>
              </div>
              <div>
                <span className="block font-serif text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-100 to-[#D4AF37]">
                  AL-MIRAJ
                </span>
                <span className="block text-[9px] tracking-widest uppercase text-[#D4AF37]/80">
                  Grand Marquee & Palace
                </span>
              </div>
            </div>

            <p className="text-xs leading-relaxed text-stone-400">
              {settings?.aboutText ||
                'Pakistan’s foremost luxury wedding and banquet destination with column-free architectural grandeur, imported crystal chandeliers, and world-class live culinary stations.'}
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={settings?.instagramUrl || 'https://instagram.com'}
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-[#142924] border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0B1916] transition"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={settings?.facebookUrl || 'https://facebook.com'}
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-[#142924] border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0B1916] transition"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={`https://wa.me/${cleanWhatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-[#142924] border border-[#D4AF37]/30 flex items-center justify-center text-emerald-400 hover:bg-emerald-600 hover:text-white transition"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div>
            <h4 className="font-serif text-white font-semibold text-sm tracking-wider uppercase mb-4 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#D4AF37]" />
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => setCurrentView('events')}
                  className="hover:text-amber-300 transition hover:translate-x-1 duration-200"
                >
                  Featured Weddings & Galas
                </button>
              </li>
              <li>
                <button
                  onClick={() => setCurrentView('decorations')}
                  className="hover:text-amber-300 transition hover:translate-x-1 duration-200"
                >
                  Stages & Decor Collections
                </button>
              </li>
              <li>
                <button
                  onClick={() => setCurrentView('menus')}
                  className="hover:text-amber-300 transition hover:translate-x-1 duration-200"
                >
                  Royal Mughlai & Banquet Menus
                </button>
              </li>
              <li>
                <button
                  onClick={() => setCurrentView('planner')}
                  className="hover:text-amber-300 transition hover:translate-x-1 duration-200 font-medium text-amber-200/90"
                >
                  Interactive Event Cost Planner
                </button>
              </li>
              <li>
                <button
                  onClick={() => setCurrentView('gallery')}
                  className="hover:text-amber-300 transition hover:translate-x-1 duration-200"
                >
                  Photo & Video Reel Gallery
                </button>
              </li>
              <li>
                <button
                  onClick={() => setCurrentView('track-inquiry')}
                  className="hover:text-amber-300 transition hover:translate-x-1 duration-200"
                >
                  Check Booking Inquiry Status
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Grand Venues */}
          <div>
            <h4 className="font-serif text-white font-semibold text-sm tracking-wider uppercase mb-4 flex items-center gap-2">
              <Crown className="w-4 h-4 text-[#D4AF37]" />
              Grand Venues
            </h4>
            <ul className="space-y-3 text-xs">
              {settings?.halls?.map((hall) => (
                <li key={hall.id} className="bg-[#142924]/60 p-2.5 rounded-lg border border-[#D4AF37]/15">
                  <div className="font-medium text-amber-100">{hall.name}</div>
                  <div className="text-stone-400 text-[11px] mt-0.5">Capacity: {hall.capacity}</div>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact & Office Info */}
          <div>
            <h4 className="font-serif text-white font-semibold text-sm tracking-wider uppercase mb-4 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#D4AF37]" />
              Banquet Office
            </h4>
            <ul className="space-y-3 text-xs text-stone-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <span>{settings?.address || 'Main Boulevard, Gulberg III, Lahore, Pakistan'}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>{settings?.contactPhone || '+92 42 35789000'}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{settings?.whatsappNumber || '+92 300 1234567'}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>{settings?.contactEmail || 'bookings@almirajmarquee.com'}</span>
              </li>
              <li className="flex items-center gap-2.5 text-stone-400">
                <Clock className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>Booking Office: Daily 11:00 AM – 11:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-4">
          <div className="flex items-center gap-1">
            <span>© {new Date().getFullYear()} {settings?.venueName || 'Al-Miraj Grand Marquee'}. All Rights Reserved.</span>
          </div>

          <div className="flex items-center gap-4 text-stone-400">
            <button
              onClick={() => setCurrentView('admin-login')}
              className="flex items-center gap-1 hover:text-amber-200 transition"
            >
              <Shield className="w-3 h-3 text-[#D4AF37]" />
              Staff Login
            </button>
            <span>•</span>
            <button onClick={() => setCurrentView('contact')} className="hover:text-amber-200 transition">
              Private Events Policy
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  Send,
  Crown,
  CheckCircle2,
  Navigation,
} from 'lucide-react';

export const ContactView: React.FC = () => {
  const { settings, submitBookingInquiry, notifySuccess, notifyError } = useApp();

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    eventType: 'Barat',
    eventDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    guestCount: 400,
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const cleanWhatsapp = (settings?.whatsappNumber || '+923001234567').replace(/[^0-9]/g, '');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) {
      notifyError('Please provide your name and phone number.');
      return;
    }

    setIsSubmitting(true);
    try {
      // Save as inquiry
      await submitBookingInquiry({
        clientName: formData.name,
        clientPhone: formData.phone,
        clientEmail: formData.email,
        eventType: formData.eventType as any,
        eventDate: formData.eventDate,
        guestCount: formData.guestCount,
        additionalNotes: formData.message,
      });

      setSubmitted(true);
      notifySuccess('Inquiry received! Our banquet director will contact you shortly.');
    } catch (err: any) {
      notifyError(err.message || 'Failed to submit inquiry.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-[#0B1916] text-stone-100 min-h-screen py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header Banner */}
      <div className="text-center space-y-3 mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#142924] border border-[#D4AF37]/30 text-xs font-semibold uppercase tracking-wider text-amber-200">
          <Crown className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span>Banquet Reservations & Tour Desk</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white">
          Contact Our Banquet Directors
        </h1>
        <p className="text-sm text-stone-400 max-w-xl mx-auto">
          Schedule an in-person venue walkthrough, food tasting session, or date availability consultation.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left 5 Cols: Venue Coordinates & Information Cards */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#142924]/80 border border-[#D4AF37]/30 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl backdrop-blur-sm">
            <h3 className="font-serif text-xl font-bold text-white border-b border-stone-800 pb-4">
              Venue Location & Timings
            </h3>

            <div className="space-y-5 text-xs sm:text-sm">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#0B1916] border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-white">Address</h4>
                  <p className="text-stone-300 leading-relaxed mt-0.5">
                    {settings?.address || 'Main Boulevard, Gulberg III, Near Cavalry Ground, Lahore, Pakistan'}
                  </p>
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] text-[#D4AF37] font-semibold mt-1 hover:underline"
                  >
                    <Navigation className="w-3 h-3" />
                    <span>Get Google Maps Directions</span>
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#0B1916] border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-white">Phone Reservations</h4>
                  <p className="text-stone-300 mt-0.5">{settings?.phone || '+92 42 35789000'}</p>
                  <p className="text-stone-400 text-[11px]">Direct banquet hotline (8 lines)</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#0B1916] border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] shrink-0">
                  <MessageCircle className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <h4 className="font-bold text-white">Direct WhatsApp Desk</h4>
                  <p className="text-stone-300 mt-0.5">{settings?.whatsappNumber || '+92 300 1234567'}</p>
                  <a
                    href={`https://wa.me/${cleanWhatsapp}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block mt-1 text-[11px] font-bold text-emerald-400 hover:underline"
                  >
                    Start Instant WhatsApp Chat →
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#0B1916] border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-white">Banquet Booking Office Hours</h4>
                  <p className="text-stone-300 mt-0.5">
                    {settings?.officeTimings || 'Monday – Sunday: 11:00 AM – 10:00 PM'}
                  </p>
                  <p className="text-stone-400 text-[11px]">Walk-ins & guided tours warmly welcomed</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right 7 Cols: Inquiry Message Form */}
        <div className="lg:col-span-7">
          <div className="bg-[#142924]/70 border border-[#D4AF37]/30 rounded-3xl p-6 sm:p-10 shadow-2xl backdrop-blur-sm">
            {submitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-950/80 border border-emerald-500/60 flex items-center justify-center text-emerald-400 mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-white">
                  Message Sent Successfully!
                </h3>
                <p className="text-xs sm:text-sm text-stone-300 max-w-md mx-auto leading-relaxed">
                  Thank you for reaching out to Al-Miraj Grand Marquee. Our Senior Banquet Manager will contact you on WhatsApp / Phone within 30 minutes.
                </p>
                <div className="pt-4">
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 rounded-xl bg-[#D4AF37] text-stone-950 font-bold text-xs"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="border-b border-stone-800 pb-4">
                  <h3 className="font-serif text-xl font-bold text-white">
                    Submit a Date & Hall Inquiry
                  </h3>
                  <p className="text-xs text-stone-400 mt-1">
                    Fill out the form below and our banquet team will check live calendar availability.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-stone-300">Your Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Dr. Salman Khan"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#0B1916] border border-[#D4AF37]/30 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-stone-300">WhatsApp / Phone *</label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +92 300 1234567"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-[#0B1916] border border-[#D4AF37]/30 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-stone-300">Email (Optional)</label>
                    <input
                      type="email"
                      placeholder="e.g. salman@gmail.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-[#0B1916] border border-[#D4AF37]/30 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-stone-300">Celebration Type</label>
                    <select
                      value={formData.eventType}
                      onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                      className="w-full bg-[#0B1916] border border-[#D4AF37]/30 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                    >
                      <option value="Barat">Barat</option>
                      <option value="Walima">Walima</option>
                      <option value="Mehndi">Mehndi</option>
                      <option value="Nikah">Nikah</option>
                      <option value="Engagement">Engagement</option>
                      <option value="Corporate">Corporate Gala</option>
                      <option value="Qawwali">Qawwali Night</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-stone-300">Desired Date</label>
                    <input
                      type="date"
                      value={formData.eventDate}
                      onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                      className="w-full bg-[#0B1916] border border-[#D4AF37]/30 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-stone-300">Expected Guests</label>
                    <input
                      type="number"
                      min={50}
                      max={2000}
                      step={50}
                      value={formData.guestCount}
                      onChange={(e) => setFormData({ ...formData, guestCount: Number(e.target.value) })}
                      className="w-full bg-[#0B1916] border border-[#D4AF37]/30 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>

                  <div className="sm:col-span-2 space-y-1.5">
                    <label className="block text-xs font-semibold text-stone-300">Message / Special Requirements</label>
                    <textarea
                      rows={3}
                      placeholder="Please let us know if you want a guided tour of The Imperial Grand Hall or have custom menu requirements."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-[#0B1916] border border-[#D4AF37]/30 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#E6C665] to-[#B89332] text-[#0B1916] font-bold text-sm tracking-wide shadow-xl hover:scale-102 transition flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4 text-[#0B1916]" />
                    <span>{isSubmitting ? 'Submitting...' : 'Send Reservation Inquiry'}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

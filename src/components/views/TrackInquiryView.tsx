import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Search,
  CheckCircle2,
  Clock,
  AlertCircle,
  XCircle,
  Crown,
  Calendar,
  Users,
  MessageCircle,
  FileText,
  PhoneCall,
  Sparkles,
} from 'lucide-react';

export const TrackInquiryView: React.FC = () => {
  const { trackedInquiryRef, inquiries, settings, notifyError, notifySuccess } = useApp();
  const [searchTerm, setSearchTerm] = useState<string>(trackedInquiryRef || '');
  const [foundInquiry, setFoundInquiry] = useState<any>(null);
  const [hasSearched, setHasSearched] = useState(false);

  useEffect(() => {
    if (trackedInquiryRef) {
      handleSearch(trackedInquiryRef);
    }
  }, [trackedInquiryRef, inquiries]);

  const handleSearch = (termToSearch?: string) => {
    const term = (termToSearch !== undefined ? termToSearch : searchTerm).trim().toLowerCase();
    setHasSearched(true);

    if (!term) {
      notifyError('Please enter a Booking Reference Code or Phone Number.');
      setFoundInquiry(null);
      return;
    }

    const matched = inquiries.find(
      (inq) =>
        inq.refNumber.toLowerCase() === term ||
        inq.clientPhone.replace(/[^0-9]/g, '').includes(term.replace(/[^0-9]/g, '')) ||
        inq.clientName.toLowerCase().includes(term)
    );

    if (matched) {
      setFoundInquiry(matched);
      notifySuccess(`Found booking inquiry ${matched.refNumber}!`);
    } else {
      setFoundInquiry(null);
      notifyError('No booking inquiry found with that reference code or phone number.');
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Confirmed':
        return (
          <span className="bg-emerald-950/80 border border-emerald-500/50 text-emerald-300 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            Confirmed Booking
          </span>
        );
      case 'Contacted':
        return (
          <span className="bg-amber-950/80 border border-amber-500/50 text-amber-300 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-amber-400" />
            Under Discussion
          </span>
        );
      case 'Cancelled':
        return (
          <span className="bg-red-950/80 border border-red-500/50 text-red-300 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5">
            <XCircle className="w-4 h-4 text-red-400" />
            Cancelled
          </span>
        );
      default:
        return (
          <span className="bg-blue-950/80 border border-blue-500/50 text-blue-300 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-blue-400" />
            New Inquiry Received
          </span>
        );
    }
  };

  const cleanWhatsapp = (settings?.whatsappNumber || '+923001234567').replace(/[^0-9]/g, '');

  return (
    <div className="bg-[#0B1916] text-stone-100 min-h-screen py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center space-y-3 mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#142924] border border-[#D4AF37]/30 text-xs font-semibold uppercase tracking-wider text-amber-200">
          <FileText className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span>Real-Time Reservation Tracking</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white">
          Track Your Event Inquiry Status
        </h1>
        <p className="text-sm text-stone-400 max-w-lg mx-auto">
          Enter your unique booking reference (e.g. <span className="text-amber-200 font-mono">ALM-2026-8891</span>) or WhatsApp phone number to check status.
        </p>
      </div>

      {/* Search Input Box */}
      <div className="bg-[#142924]/80 border border-[#D4AF37]/30 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-sm mb-10">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSearch();
          }}
          className="flex flex-col sm:flex-row gap-3"
        >
          <div className="relative flex-1">
            <Search className="w-5 h-5 text-stone-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="e.g. ALM-2026-8891 or 03001234567"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#0B1916] border border-[#D4AF37]/30 rounded-2xl pl-12 pr-4 py-3.5 text-sm text-white placeholder-stone-400 focus:outline-none focus:border-[#D4AF37]"
            />
          </div>

          <button
            type="submit"
            className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-[#D4AF37] to-[#B89332] text-[#0B1916] font-bold text-sm shadow-md hover:scale-102 transition"
          >
            Lookup Inquiry
          </button>
        </form>
      </div>

      {/* Search Result Card */}
      {foundInquiry ? (
        <div className="bg-[#142924]/70 border border-[#D4AF37]/40 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl animate-in fade-in duration-300">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-800 pb-6">
            <div>
              <span className="text-[11px] text-[#D4AF37] font-mono font-bold tracking-wider uppercase">
                Reference: {foundInquiry.refNumber}
              </span>
              <h2 className="font-serif text-2xl font-bold text-white mt-1">
                {foundInquiry.eventType} Celebration
              </h2>
              <div className="text-xs text-stone-400 mt-1">
                Client: <span className="text-stone-200 font-semibold">{foundInquiry.clientName}</span> ({foundInquiry.clientPhone})
              </div>
            </div>

            <div>{getStatusBadge(foundInquiry.status)}</div>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
            <div className="bg-[#0B1916] p-3.5 rounded-xl border border-stone-800">
              <span className="text-stone-500 block text-[10px] uppercase">Event Date</span>
              <span className="font-semibold text-white mt-1 block">{foundInquiry.eventDate}</span>
            </div>
            <div className="bg-[#0B1916] p-3.5 rounded-xl border border-stone-800">
              <span className="text-stone-500 block text-[10px] uppercase">Time Slot</span>
              <span className="font-semibold text-white mt-1 block">{foundInquiry.timeSlot}</span>
            </div>
            <div className="bg-[#0B1916] p-3.5 rounded-xl border border-stone-800">
              <span className="text-stone-500 block text-[10px] uppercase">Guest Count</span>
              <span className="font-semibold text-amber-200 mt-1 block">{foundInquiry.guestCount} Guests</span>
            </div>
            <div className="bg-[#0B1916] p-3.5 rounded-xl border border-stone-800">
              <span className="text-stone-500 block text-[10px] uppercase">Venue Hall</span>
              <span className="font-semibold text-white mt-1 block">{foundInquiry.hallName}</span>
            </div>
          </div>

          {/* Selections breakdown */}
          <div className="bg-[#0B1916] p-4 rounded-xl border border-stone-800 text-xs space-y-2">
            <div className="flex justify-between text-stone-300">
              <span className="text-stone-400">Stage & Decor:</span>
              <span className="font-medium text-white">{foundInquiry.decorName || 'Standard Setup'}</span>
            </div>
            <div className="flex justify-between text-stone-300">
              <span className="text-stone-400">Banquet Menu:</span>
              <span className="font-medium text-white">{foundInquiry.menuName || 'Custom Menu'}</span>
            </div>
            {foundInquiry.addons?.length > 0 && (
              <div className="flex justify-between text-stone-300">
                <span className="text-stone-400">VIP Add-ons:</span>
                <span className="font-medium text-white">{foundInquiry.addons.join(', ')}</span>
              </div>
            )}
            <div className="pt-2 border-t border-stone-800 flex justify-between items-center">
              <span className="font-bold text-stone-300">Estimated Total:</span>
              <span className="font-serif text-lg font-bold text-amber-200">
                {settings?.currencySymbol || 'Rs.'} {foundInquiry.totalEstimatedCost.toLocaleString()}
              </span>
            </div>
          </div>

          {/* Coordinator Action */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-stone-400">
              Need immediate date reservation confirmation? Connect with our senior banquet director on WhatsApp:
            </div>

            <a
              href={`https://wa.me/${cleanWhatsapp}?text=${encodeURIComponent(
                `Hello Al-Miraj Banquet Director, I am inquiring about booking status for Reference Code: ${foundInquiry.refNumber} (${foundInquiry.clientName}).`
              )}`}
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg flex items-center justify-center gap-2 transition"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Connect on WhatsApp</span>
            </a>
          </div>
        </div>
      ) : hasSearched ? (
        <div className="text-center py-16 bg-[#142924]/40 rounded-3xl border border-stone-800 space-y-3">
          <AlertCircle className="w-10 h-10 text-amber-400 mx-auto opacity-70" />
          <h3 className="font-serif text-xl font-bold text-white">No Inquiry Found</h3>
          <p className="text-xs text-stone-400 max-w-sm mx-auto">
            Please double check your reference number or contact our banquet office directly.
          </p>
        </div>
      ) : null}
    </div>
  );
};

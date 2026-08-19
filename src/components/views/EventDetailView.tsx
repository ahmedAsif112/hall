import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  ArrowLeft,
  Calendar,
  Users,
  MapPin,
  Sparkles,
  UtensilsCrossed,
  Play,
  Share2,
  Crown,
  ChevronRight,
  Maximize2,
} from 'lucide-react';
import { LightboxModal } from '../LightboxModal';

export const EventDetailView: React.FC = () => {
  const {
    events,
    selectedEventId,
    setCurrentView,
    updatePlanner,
    decorations,
    menus,
    settings,
    notifySuccess,
  } = useApp();

  const event = events.find((e) => e.id === selectedEventId) || events[0];

  const [lightboxState, setLightboxState] = useState<{
    isOpen: boolean;
    images: string[];
    index: number;
    videoUrl?: string;
    title?: string;
  }>({
    isOpen: false,
    images: [],
    index: 0,
  });

  if (!event) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 text-center text-white">
        <h2 className="font-serif text-2xl font-bold mb-4">Event Story Not Found</h2>
        <button
          onClick={() => setCurrentView('events')}
          className="px-6 py-2.5 rounded-xl bg-[#D4AF37] text-stone-950 font-bold text-xs"
        >
          Back to Events Archive
        </button>
      </div>
    );
  }

  const allImages = [event.coverImage, ...(event.galleryImages || [])];

  const handlePlanSimilar = () => {
    // Find matching decor/menu
    const matchedDecor = decorations.find((d) => d.name === event.decorThemeUsed);
    const matchedMenu = menus.find((m) => m.name === event.menuPackageUsed);

    updatePlanner({
      eventType: event.category === 'All' ? 'Barat' : (event.category as any),
      guestCount: event.guestCount || 450,
      selectedDecorId: matchedDecor?.id || 'decor-royal-gold',
      selectedMenuId: matchedMenu?.id || 'menu-imperial-royal',
    });

    setCurrentView('planner');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    notifySuccess(`Planner configured based on ${event.title}!`);
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      notifySuccess('Event link copied to clipboard!');
    }
  };

  return (
    <div className="bg-[#0B1916] text-stone-100 min-h-screen pb-24">
      {/* Top Back Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-4">
        <button
          onClick={() => setCurrentView('events')}
          className="inline-flex items-center gap-2 text-xs font-semibold text-amber-200/90 hover:text-white bg-[#142924] border border-[#D4AF37]/30 px-3.5 py-2 rounded-xl transition"
        >
          <ArrowLeft className="w-4 h-4 text-[#D4AF37]" />
          <span>Back to All Events</span>
        </button>
      </div>

      {/* Hero Banner with Vignette */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="relative h-80 sm:h-[480px] rounded-3xl overflow-hidden shadow-2xl border border-[#D4AF37]/30">
          <img
            src={event.coverImage}
            alt={event.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1916] via-[#0B1916]/50 to-transparent" />

          {/* Details on Hero */}
          <div className="absolute bottom-6 left-6 right-6 sm:bottom-10 sm:left-10 sm:right-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#0B1916]/80 backdrop-blur-md text-xs font-bold text-[#D4AF37] border border-[#D4AF37]/40">
                <span>{event.category} Celebration</span>
              </div>
              <h1 className="font-serif text-2xl sm:text-4xl md:text-5xl font-bold text-white leading-tight">
                {event.title}
              </h1>
              <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-amber-100/90">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-[#D4AF37]" />
                  {event.date}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-[#D4AF37]" />
                  {event.guestCount} Guests
                </span>
                <span>•</span>
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#D4AF37]" />
                  {event.hallName}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={handleShare}
                className="p-3 rounded-xl bg-[#142924]/90 hover:bg-[#142924] border border-[#D4AF37]/40 text-stone-200 hover:text-white transition"
                aria-label="Share"
              >
                <Share2 className="w-4 h-4 text-[#D4AF37]" />
              </button>

              <button
                onClick={handlePlanSimilar}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#E6C665] to-[#B89332] text-[#0B1916] font-bold text-xs sm:text-sm shadow-xl hover:scale-105 transition flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-[#0B1916]" />
                <span>Plan a Similar Wedding</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Column: Story Description, Video, Gallery */}
        <div className="lg:col-span-8 space-y-10">
          {/* Story Text */}
          <div className="bg-[#142924]/60 border border-[#D4AF37]/20 rounded-2xl p-6 sm:p-8 space-y-4">
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
              <Crown className="w-5 h-5 text-[#D4AF37]" />
              The Celebration Story
            </h2>
            <p className="text-stone-300 text-sm leading-relaxed whitespace-pre-line">
              {event.description}
            </p>
          </div>

          {/* Video Highlight (If present) */}
          {event.videoUrl && (
            <div className="bg-[#142924]/60 border border-[#D4AF37]/20 rounded-2xl p-6 space-y-4">
              <h3 className="font-serif text-lg font-bold text-white flex items-center gap-2">
                <Play className="w-4 h-4 text-[#D4AF37] fill-[#D4AF37]" />
                Event Video Highlight Reel
              </h3>
              <div className="aspect-video w-full rounded-xl overflow-hidden border border-stone-800 shadow-xl bg-black">
                {event.videoUrl.includes('youtube') || event.videoUrl.includes('youtu.be') ? (
                  <iframe
                    src={event.videoUrl}
                    title={event.title}
                    className="w-full h-full"
                    allowFullScreen
                  />
                ) : (
                  <video src={event.videoUrl} controls className="w-full h-full object-contain" />
                )}
              </div>
            </div>
          )}

          {/* Photo Gallery Grid */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-xl font-bold text-white">
                Photo Gallery ({allImages.length} High-Res Photos)
              </h3>
              <span className="text-xs text-stone-400">Click any image to enlarge</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {allImages.map((img, idx) => (
                <div
                  key={idx}
                  onClick={() =>
                    setLightboxState({
                      isOpen: true,
                      images: allImages,
                      index: idx,
                      title: `${event.title} — Photo ${idx + 1}`,
                    })
                  }
                  className="relative h-44 sm:h-52 rounded-xl overflow-hidden border border-[#D4AF37]/20 group cursor-pointer"
                >
                  <img
                    src={img}
                    alt={`${event.title} ${idx}`}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Maximize2 className="w-6 h-6 text-amber-200" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Sidebar: Key Specs & Book Button */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-[#142924]/80 border border-[#D4AF37]/30 rounded-2xl p-6 space-y-6 sticky top-28 backdrop-blur-md shadow-2xl">
            <div className="border-b border-stone-800 pb-4">
              <span className="text-[11px] text-[#D4AF37] uppercase tracking-wider font-semibold">
                Event Specifications
              </span>
              <h3 className="font-serif text-lg font-bold text-white mt-1">
                Celebration Details
              </h3>
            </div>

            <div className="space-y-4 text-xs">
              <div className="flex items-center justify-between border-b border-stone-800/60 pb-2.5">
                <span className="text-stone-400">Event Category</span>
                <span className="font-semibold text-white">{event.category}</span>
              </div>
              <div className="flex items-center justify-between border-b border-stone-800/60 pb-2.5">
                <span className="text-stone-400">Date Hosted</span>
                <span className="font-semibold text-white">{event.date}</span>
              </div>
              <div className="flex items-center justify-between border-b border-stone-800/60 pb-2.5">
                <span className="text-stone-400">Guests Attended</span>
                <span className="font-semibold text-amber-200">{event.guestCount} Guests</span>
              </div>
              <div className="flex items-center justify-between border-b border-stone-800/60 pb-2.5">
                <span className="text-stone-400">Banquet Hall</span>
                <span className="font-semibold text-white">{event.hallName}</span>
              </div>

              {event.decorThemeUsed && (
                <div className="pt-2">
                  <div className="text-stone-400 mb-1">Stage & Decor Theme:</div>
                  <div className="p-2.5 rounded-lg bg-[#0B1916] border border-[#D4AF37]/20 text-amber-100 font-medium flex items-center gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                    <span>{event.decorThemeUsed}</span>
                  </div>
                </div>
              )}

              {event.menuPackageUsed && (
                <div className="pt-1">
                  <div className="text-stone-400 mb-1">Banquet Menu Package:</div>
                  <div className="p-2.5 rounded-lg bg-[#0B1916] border border-[#D4AF37]/20 text-amber-100 font-medium flex items-center gap-2">
                    <UtensilsCrossed className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                    <span>{event.menuPackageUsed}</span>
                  </div>
                </div>
              )}
            </div>

            <div className="pt-2 space-y-3">
              <button
                onClick={handlePlanSimilar}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#B89332] text-[#0B1916] font-bold text-xs tracking-wide shadow-lg hover:scale-102 transition flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-[#0B1916]" />
                <span>Customize & Plan This Event</span>
              </button>

              <p className="text-[11px] text-stone-400 text-center leading-relaxed">
                Loads this hall, decor, and guest count directly into your live cost estimator!
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      <LightboxModal
        isOpen={lightboxState.isOpen}
        onClose={() => setLightboxState({ ...lightboxState, isOpen: false })}
        images={lightboxState.images}
        initialIndex={lightboxState.index}
        videoUrl={lightboxState.videoUrl}
        title={lightboxState.title}
      />
    </div>
  );
};

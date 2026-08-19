import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { EventCategory } from '../../types';
import {
  Calendar,
  Users,
  Search,
  ChevronRight,
  Play,
  Sparkles,
  Crown,
} from 'lucide-react';

const CATEGORIES: EventCategory[] = [
  'All',
  'Wedding',
  'Barat',
  'Walima',
  'Mehndi',
  'Nikah',
  'Engagement',
  'Corporate',
  'Qawwali & Gala',
];

export const EventsView: React.FC = () => {
  const { events, setSelectedEventId, setCurrentView } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<EventCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredEvents = events.filter((e) => {
    const matchCat = selectedCategory === 'All' || e.category === selectedCategory;
    const matchSearch =
      !searchQuery ||
      e.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.hallName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  const openEvent = (id: string) => {
    setSelectedEventId(id);
    setCurrentView('event-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-[#0B1916] text-stone-100 min-h-screen py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header Banner */}
      <div className="text-center space-y-3 mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#142924] border border-[#D4AF37]/30 text-xs font-semibold uppercase tracking-wider text-amber-200">
          <Crown className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span>Real Celebrations Archive</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white">
          Events Showcase & Real Weddings
        </h1>
        <p className="text-sm text-stone-400 max-w-2xl mx-auto">
          Explore real Barats, Walimas, festive Mehndis, and corporate galas hosted at Al-Miraj Grand Marquee.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="space-y-4 mb-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Categories Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto w-full pb-2 sm:pb-0 scrollbar-none">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#D4AF37] text-stone-950 shadow-md shadow-amber-500/20'
                    : 'bg-[#142924] text-stone-300 hover:bg-[#1f3d36] border border-[#D4AF37]/20'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full sm:w-72 shrink-0">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search wedding stories..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#142924] border border-[#D4AF37]/30 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-stone-400 focus:outline-none focus:border-[#D4AF37]"
            />
          </div>
        </div>
      </div>

      {/* Events Grid */}
      {filteredEvents.length === 0 ? (
        <div className="text-center py-16 bg-[#142924]/40 rounded-2xl border border-stone-800 space-y-3">
          <Sparkles className="w-8 h-8 text-[#D4AF37] mx-auto opacity-60" />
          <h3 className="font-serif text-lg font-bold text-white">No events found</h3>
          <p className="text-xs text-stone-400">Try selecting a different category or search term.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map((event) => (
            <div
              key={event.id}
              onClick={() => openEvent(event.id)}
              className="bg-[#142924]/60 border border-[#D4AF37]/25 rounded-2xl overflow-hidden hover:border-[#D4AF37]/70 hover:shadow-2xl hover:shadow-amber-950/40 transition duration-300 group cursor-pointer flex flex-col justify-between"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={event.coverImage}
                  alt={event.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 bg-[#0B1916]/85 backdrop-blur-md px-2.5 py-1 rounded-md text-[11px] font-semibold text-[#D4AF37] border border-[#D4AF37]/30">
                  {event.category}
                </div>
                {event.videoUrl && (
                  <div className="absolute bottom-3 right-3 bg-black/75 backdrop-blur-md p-2 rounded-full text-white">
                    <Play className="w-4 h-4 text-amber-300 fill-amber-300" />
                  </div>
                )}
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center gap-3 text-[11px] text-stone-400 mb-2">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-[#D4AF37]" />
                      {event.date}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Users className="w-3 h-3 text-[#D4AF37]" />
                      {event.guestCount} Guests
                    </span>
                  </div>

                  <h3 className="font-serif text-lg font-bold text-white group-hover:text-amber-200 transition">
                    {event.title}
                  </h3>

                  <p className="text-xs text-stone-300 line-clamp-2 mt-2 leading-relaxed">
                    {event.description}
                  </p>

                  <div className="mt-3 text-[11px] text-amber-200/80 bg-[#0B1916]/60 p-2 rounded-lg border border-stone-800">
                    <span className="font-medium">Venue:</span> {event.hallName}
                  </div>
                </div>

                <div className="pt-4 border-t border-stone-800/80 flex items-center justify-between text-xs text-[#D4AF37] font-semibold">
                  <span>View Photos & Story</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

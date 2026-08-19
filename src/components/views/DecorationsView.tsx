import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { DecorCategory } from '../../types';
import {
  Sparkles,
  CheckCircle2,
  Maximize2,
  Crown,
  Search,
  Check,
} from 'lucide-react';
import { LightboxModal } from '../LightboxModal';

const CATEGORIES: DecorCategory[] = [
  'All',
  'Stage',
  'Entrance',
  'Floral Tunnel',
  'Tables & Seating',
  'Ambient Lighting',
  'Traditional Royal',
  'Modern Luxury',
];

export const DecorationsView: React.FC = () => {
  const { decorations, settings, updatePlanner, planner, setCurrentView, notifySuccess } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<DecorCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const [lightboxState, setLightboxState] = useState<{
    isOpen: boolean;
    images: string[];
    index: number;
    title?: string;
  }>({
    isOpen: false,
    images: [],
    index: 0,
  });

  const filteredDecor = decorations.filter((d) => {
    const matchCat = selectedCategory === 'All' || d.category === selectedCategory;
    const matchSearch =
      !searchQuery ||
      d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  const selectDecor = (id: string, name: string) => {
    updatePlanner({ selectedDecorId: id });
    notifySuccess(`Selected decor theme "${name}"!`);
  };

  const selectAndProceed = (id: string, name: string) => {
    updatePlanner({ selectedDecorId: id });
    setCurrentView('planner');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    notifySuccess(`Theme "${name}" added to your event plan!`);
  };

  return (
    <div className="bg-[#0B1916] text-stone-100 min-h-screen py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header Banner */}
      <div className="text-center space-y-3 mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#142924] border border-[#D4AF37]/30 text-xs font-semibold uppercase tracking-wider text-amber-200">
          <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span>Bespoke Event Styling</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white">
          Stages & Luxury Decor Collections
        </h1>
        <p className="text-sm text-stone-400 max-w-2xl mx-auto">
          Immerse your guests in majestic setups featuring imported florals, Austrian crystal chandeliers,
          hand-carved backdrops, and architectural ambient lighting.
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
              placeholder="Search decor designs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#142924] border border-[#D4AF37]/30 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-stone-400 focus:outline-none focus:border-[#D4AF37]"
            />
          </div>
        </div>
      </div>

      {/* Decorations Grid */}
      {filteredDecor.length === 0 ? (
        <div className="text-center py-16 bg-[#142924]/40 rounded-2xl border border-stone-800 space-y-3">
          <Sparkles className="w-8 h-8 text-[#D4AF37] mx-auto opacity-60" />
          <h3 className="font-serif text-lg font-bold text-white">No decor themes found</h3>
          <p className="text-xs text-stone-400">Try selecting a different category or search term.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredDecor.map((decor) => {
            const isSelected = planner.selectedDecorId === decor.id;
            return (
              <div
                key={decor.id}
                className={`bg-[#142924]/70 border rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-300 ${
                  isSelected
                    ? 'border-[#D4AF37] shadow-2xl shadow-amber-950/60 ring-2 ring-[#D4AF37]'
                    : 'border-[#D4AF37]/25 hover:border-[#D4AF37]/60'
                }`}
              >
                {/* Photo Header */}
                <div className="relative h-64 overflow-hidden group">
                  <img
                    src={decor.images[0]}
                    alt={decor.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-[#0B1916]/85 backdrop-blur-md px-2.5 py-1 rounded-md text-[11px] font-semibold text-[#D4AF37] border border-[#D4AF37]/30">
                    {decor.category}
                  </div>

                  <button
                    onClick={() =>
                      setLightboxState({
                        isOpen: true,
                        images: decor.images,
                        index: 0,
                        title: decor.name,
                      })
                    }
                    className="absolute top-3 right-3 p-2 rounded-lg bg-black/60 hover:bg-black/80 text-white backdrop-blur-sm transition"
                    aria-label="Enlarge Photos"
                  >
                    <Maximize2 className="w-4 h-4 text-amber-200" />
                  </button>

                  <div className="absolute bottom-3 right-3 bg-[#0B1916]/90 backdrop-blur-md px-3 py-1 rounded-lg text-xs font-bold text-amber-200 border border-[#D4AF37]/40">
                    {settings?.currencySymbol || 'Rs.'} {decor.price.toLocaleString()}
                  </div>

                  {isSelected && (
                    <div className="absolute bottom-3 left-3 bg-[#D4AF37] text-stone-950 px-2.5 py-1 rounded-md text-[11px] font-bold flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" />
                      <span>Selected Theme</span>
                    </div>
                  )}
                </div>

                {/* Details Body */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="font-serif text-lg font-bold text-white mb-2">
                      {decor.name}
                    </h3>
                    <p className="text-xs text-stone-300 leading-relaxed mb-4">
                      {decor.description}
                    </p>

                    <div className="space-y-2">
                      <div className="text-[11px] uppercase tracking-wider text-amber-200/90 font-semibold">
                        What's Included:
                      </div>
                      {decor.features.map((f, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-stone-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
                          <span>{f}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-5 border-t border-stone-800 flex items-center justify-between gap-3">
                    <button
                      onClick={() =>
                        setLightboxState({
                          isOpen: true,
                          images: decor.images,
                          index: 0,
                          title: decor.name,
                        })
                      }
                      className="text-xs text-stone-400 hover:text-white transition underline"
                    >
                      Gallery ({decor.images.length})
                    </button>

                    <div className="flex items-center gap-2">
                      {isSelected ? (
                        <button
                          onClick={() => {
                            setCurrentView('planner');
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs transition"
                        >
                          View in Planner
                        </button>
                      ) : (
                        <button
                          onClick={() => selectAndProceed(decor.id, decor.name)}
                          className="px-4 py-2 rounded-xl bg-[#D4AF37] hover:bg-[#c49f2e] text-stone-950 font-bold text-xs transition shadow-md"
                        >
                          Select for Event
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Lightbox Modal */}
      <LightboxModal
        isOpen={lightboxState.isOpen}
        onClose={() => setLightboxState({ ...lightboxState, isOpen: false })}
        images={lightboxState.images}
        initialIndex={lightboxState.index}
        title={lightboxState.title}
      />
    </div>
  );
};

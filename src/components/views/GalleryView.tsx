import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { LightboxModal } from '../LightboxModal';
import {
  Camera,
  Play,
  Maximize2,
  Sparkles,
  Crown,
  Search,
} from 'lucide-react';

const GALLERY_TAGS = [
  'All',
  'Grand Ballroom',
  'Barat Stage',
  'Mehndi Setup',
  'Walima Theme',
  'Mughal Lawn',
  'Culinary & Buffet',
  'Chandeliers & Ambience',
];

export const GalleryView: React.FC = () => {
  const { mediaItems, events, decorations } = useApp();
  const [selectedTag, setSelectedTag] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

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

  // Aggregate media items from mediaItems list + event gallery photos + decor photos
  const combinedMedia = [
    ...mediaItems.map((m) => ({
      id: m.id,
      title: m.title,
      url: m.url,
      type: m.type,
      category: m.category,
      videoUrl: m.type === 'video' ? m.url : undefined,
    })),
    ...events.flatMap((e) =>
      (e.galleryImages || []).map((img, idx) => ({
        id: `ev-${e.id}-${idx}`,
        title: `${e.title} - Highlight ${idx + 1}`,
        url: img,
        type: 'image' as const,
        category: e.category,
        videoUrl: e.videoUrl,
      }))
    ),
    ...decorations.flatMap((d) =>
      d.images.map((img, idx) => ({
        id: `dec-${d.id}-${idx}`,
        title: `${d.name} Stage Decor`,
        url: img,
        type: 'image' as const,
        category: d.category,
      }))
    ),
  ];

  // Deduplicate by URL
  const uniqueMedia = Array.from(new Map(combinedMedia.map((m) => [m.url, m])).values());

  const filteredMedia = uniqueMedia.filter((m) => {
    const matchTag =
      selectedTag === 'All' ||
      m.category?.toLowerCase().includes(selectedTag.toLowerCase()) ||
      m.title.toLowerCase().includes(selectedTag.toLowerCase());
    const matchSearch =
      !searchQuery ||
      m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.category?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchTag && matchSearch;
  });

  const allFilteredImages = filteredMedia.filter((m) => m.type === 'image').map((m) => m.url);

  const openLightbox = (clickedUrl: string, title?: string, videoUrl?: string) => {
    const idx = allFilteredImages.indexOf(clickedUrl);
    setLightboxState({
      isOpen: true,
      images: allFilteredImages.length > 0 ? allFilteredImages : [clickedUrl],
      index: idx >= 0 ? idx : 0,
      videoUrl: videoUrl,
      title: title,
    });
  };

  return (
    <div className="bg-[#0B1916] text-stone-100 min-h-screen py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header Banner */}
      <div className="text-center space-y-3 mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#142924] border border-[#D4AF37]/30 text-xs font-semibold uppercase tracking-wider text-amber-200">
          <Camera className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span>Visual Majesty & Film Reels</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white">
          Visual Gallery & Cinematic Reels
        </h1>
        <p className="text-sm text-stone-400 max-w-2xl mx-auto">
          Take an immersive tour through our opulent halls, fairytale lighting, royal stages, and unforgettable festive moments.
        </p>
      </div>

      {/* Filter Tabs & Search */}
      <div className="space-y-4 mb-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto w-full pb-2 sm:pb-0 scrollbar-none">
            {GALLERY_TAGS.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  selectedTag === tag
                    ? 'bg-[#D4AF37] text-stone-950 shadow-md shadow-amber-500/20'
                    : 'bg-[#142924] text-stone-300 hover:bg-[#1f3d36] border border-[#D4AF37]/20'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72 shrink-0">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search gallery..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#142924] border border-[#D4AF37]/30 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-stone-400 focus:outline-none focus:border-[#D4AF37]"
            />
          </div>
        </div>
      </div>

      {/* Media Grid */}
      {filteredMedia.length === 0 ? (
        <div className="text-center py-16 bg-[#142924]/40 rounded-2xl border border-stone-800 space-y-3">
          <Sparkles className="w-8 h-8 text-[#D4AF37] mx-auto opacity-60" />
          <h3 className="font-serif text-lg font-bold text-white">No media found</h3>
          <p className="text-xs text-stone-400">Try choosing a different category or search term.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredMedia.map((item) => (
            <div
              key={item.id}
              onClick={() => openLightbox(item.url, item.title, item.videoUrl)}
              className="relative h-64 rounded-2xl overflow-hidden border border-[#D4AF37]/20 group cursor-pointer bg-[#142924]"
            >
              <img
                src={item.url}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />

              {item.type === 'video' || item.videoUrl ? (
                <div className="absolute top-3 right-3 bg-[#D4AF37] text-stone-950 p-2 rounded-full shadow-lg">
                  <Play className="w-3.5 h-3.5 fill-stone-950" />
                </div>
              ) : (
                <div className="absolute top-3 right-3 bg-black/60 p-2 rounded-lg text-white opacity-0 group-hover:opacity-100 transition">
                  <Maximize2 className="w-3.5 h-3.5 text-amber-200" />
                </div>
              )}

              <div className="absolute bottom-3 left-3 right-3">
                <span className="text-[10px] uppercase font-bold text-[#D4AF37] block">
                  {item.category || 'Luxury Moments'}
                </span>
                <h4 className="font-serif text-xs font-bold text-white truncate">
                  {item.title}
                </h4>
              </div>
            </div>
          ))}
        </div>
      )}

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

import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Play, Maximize2 } from 'lucide-react';

interface LightboxModalProps {
  isOpen: boolean;
  onClose: () => void;
  images: string[];
  initialIndex?: number;
  videoUrl?: string;
  title?: string;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  isOpen,
  onClose,
  images,
  initialIndex = 0,
  videoUrl,
  title,
}) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [showVideo, setShowVideo] = useState(false);

  if (!isOpen) return null;

  const hasMultiple = images.length > 1;

  const prev = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const next = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      {/* Top Header */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-20 text-white">
        <div className="flex items-center gap-3">
          {title && (
            <h3 className="font-serif text-sm sm:text-base font-semibold text-amber-200 truncate max-w-xs sm:max-w-md">
              {title}
            </h3>
          )}
          {images.length > 0 && !showVideo && (
            <span className="text-xs text-stone-400 bg-stone-900/80 px-2.5 py-1 rounded-full border border-stone-800">
              {currentIndex + 1} / {images.length}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {videoUrl && (
            <button
              onClick={() => setShowVideo(!showVideo)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition ${
                showVideo
                  ? 'bg-[#D4AF37] text-stone-950'
                  : 'bg-stone-800 hover:bg-stone-700 text-amber-200'
              }`}
            >
              <Play className="w-3.5 h-3.5" />
              <span>{showVideo ? 'View Photos' : 'Watch Video Reel'}</span>
            </button>
          )}

          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-stone-800/80 hover:bg-stone-700 text-stone-300 hover:text-white transition"
            aria-label="Close Viewer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative w-full max-w-5xl h-[80vh] flex items-center justify-center">
        {showVideo && videoUrl ? (
          <div className="w-full h-full max-w-4xl aspect-video flex items-center justify-center bg-stone-900 rounded-2xl overflow-hidden shadow-2xl border border-[#D4AF37]/30">
            {videoUrl.includes('youtube') || videoUrl.includes('youtu.be') ? (
              <iframe
                src={videoUrl}
                title="Event Video Highlight"
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <video src={videoUrl} controls autoPlay className="w-full h-full object-contain" />
            )}
          </div>
        ) : images.length > 0 ? (
          <div className="relative w-full h-full flex items-center justify-center">
            <img
              src={images[currentIndex]}
              alt={`Event Gallery ${currentIndex + 1}`}
              className="max-w-full max-h-full object-contain rounded-xl shadow-2xl transition-all duration-300 select-none"
            />

            {hasMultiple && (
              <>
                <button
                  onClick={prev}
                  className="absolute left-2 sm:left-4 p-3 rounded-full bg-black/60 hover:bg-[#D4AF37] hover:text-[#0B1916] text-white border border-white/20 transition-all"
                  aria-label="Previous Image"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>

                <button
                  onClick={next}
                  className="absolute right-2 sm:right-4 p-3 rounded-full bg-black/60 hover:bg-[#D4AF37] hover:text-[#0B1916] text-white border border-white/20 transition-all"
                  aria-label="Next Image"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}
          </div>
        ) : (
          <div className="text-stone-400">No media available</div>
        )}
      </div>

      {/* Bottom Thumbnail Strip */}
      {!showVideo && images.length > 1 && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 max-w-md w-full px-4 flex items-center justify-center gap-2 overflow-x-auto py-2">
          {images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`w-14 h-10 shrink-0 rounded-md overflow-hidden border-2 transition ${
                currentIndex === idx
                  ? 'border-[#D4AF37] scale-105 shadow-md shadow-amber-500/20'
                  : 'border-transparent opacity-60 hover:opacity-100'
              }`}
            >
              <img src={img} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

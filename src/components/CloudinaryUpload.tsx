import React, { useState, useRef } from 'react';
import { api } from '../lib/api';
import { UploadCloud, Image as ImageIcon, CheckCircle, AlertCircle, Loader2, Sparkles, X } from 'lucide-react';

interface CloudinaryUploadProps {
  onUploadSuccess: (url: string, mediaItem?: any) => void;
  folder?: string;
  category?: string;
  defaultTitle?: string;
  label?: string;
  showSaveToGalleryOption?: boolean;
}

export const CloudinaryUpload: React.FC<CloudinaryUploadProps> = ({
  onUploadSuccess,
  folder = 'almiraj_marquee',
  category = 'Gallery',
  defaultTitle = '',
  label = 'Upload Photo to Cloudinary',
  showSaveToGalleryOption = false,
}) => {
  const [isUploading, setIsUploading] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [title, setTitle] = useState(defaultTitle);
  const [saveToGallery, setSaveToGallery] = useState(showSaveToGalleryOption);
  const [uploadedUrl, setUploadedUrl] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const processFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      setStatusMsg({ type: 'error', text: 'Please select an image file (PNG, JPG, WEBP).' });
      return;
    }

    if (file.size > 15 * 1024 * 1024) {
      setStatusMsg({ type: 'error', text: 'Image file size exceeds 15MB limit.' });
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUri = e.target?.result as string;
      setPreview(dataUri);
      setStatusMsg(null);
      if (!title) {
        // Generate nice default title from filename
        const cleanName = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ');
        setTitle(cleanName);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!preview) {
      setStatusMsg({ type: 'error', text: 'Please select an image file first.' });
      return;
    }

    setIsUploading(true);
    setStatusMsg(null);

    try {
      // First attempt server-side authenticated Cloudinary upload
      const res = await api.uploadToCloudinary({
        image: preview,
        folder,
        title: saveToGallery || showSaveToGalleryOption ? title || 'Grand Marquee Celebration' : undefined,
        category,
      });

      if (res.data && res.data.url) {
        setUploadedUrl(res.data.url);
        setStatusMsg({ type: 'success', text: 'Uploaded to Cloudinary successfully!' });
        onUploadSuccess(res.data.url, res.data.mediaItem);
      }
    } catch (err: any) {
      // Fallback: If server has no secret, try direct client-side preset or explain clearly
      setStatusMsg({
        type: 'error',
        text: err.message || 'Upload failed. Check Cloudinary settings in Admin Settings or .env.',
      });
    } finally {
      setIsUploading(false);
    }
  };

  const handleClear = () => {
    setPreview(null);
    setUploadedUrl(null);
    setStatusMsg(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="bg-[#0B1916] border border-[#D4AF37]/30 rounded-2xl p-4 space-y-4 text-xs text-stone-200">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-[#D4AF37]/20 flex items-center justify-center text-[#D4AF37]">
            <UploadCloud className="w-3.5 h-3.5" />
          </div>
          <span className="font-semibold text-white">{label}</span>
        </div>

        {preview && (
          <button
            type="button"
            onClick={handleClear}
            className="text-stone-400 hover:text-stone-200 text-[11px] flex items-center gap-1"
          >
            <X className="w-3.5 h-3.5" /> Clear
          </button>
        )}
      </div>

      {/* Drag and Drop Zone */}
      {!preview ? (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition flex flex-col items-center justify-center gap-2 ${
            isDragging
              ? 'border-[#D4AF37] bg-[#D4AF37]/10'
              : 'border-stone-700 hover:border-[#D4AF37]/60 bg-[#142924]/40 hover:bg-[#142924]/80'
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
          <div className="w-10 h-10 rounded-full bg-[#142924] border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37]">
            <ImageIcon className="w-5 h-5" />
          </div>
          <div>
            <p className="font-semibold text-white text-xs">
              Click to select or drag & drop high-res photo
            </p>
            <p className="text-stone-400 text-[10px] mt-0.5">
              JPG, PNG, WEBP up to 15MB • Uploads straight to Cloudinary
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {/* Preview card */}
          <div className="relative rounded-xl overflow-hidden border border-stone-700 bg-black/40 max-h-48 flex items-center justify-center">
            <img src={preview} alt="Upload preview" className="max-h-48 w-auto object-contain rounded-lg" />
            {uploadedUrl && (
              <div className="absolute inset-0 bg-black/60 backdrop-blur-xs flex flex-col items-center justify-center gap-1 text-emerald-300">
                <CheckCircle className="w-8 h-8 text-emerald-400 animate-bounce" />
                <span className="font-bold text-xs text-white">Live on Cloudinary CDN</span>
              </div>
            )}
          </div>

          {showSaveToGalleryOption && !uploadedUrl && (
            <div className="space-y-2">
              <input
                type="text"
                placeholder="Asset Title (e.g., Barat Stage Grand Chandelier)"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-[#142924] border border-stone-700 rounded-lg px-3 py-1.5 text-xs text-white placeholder-stone-400"
              />
              <label className="flex items-center gap-2 cursor-pointer text-stone-300 text-[11px]">
                <input
                  type="checkbox"
                  checked={saveToGallery}
                  onChange={(e) => setSaveToGallery(e.target.checked)}
                  className="rounded border-stone-700 text-[#D4AF37] focus:ring-0"
                />
                <span>Also automatically publish to public Gallery Showcase</span>
              </label>
            </div>
          )}

          {!uploadedUrl && (
            <button
              type="button"
              disabled={isUploading}
              onClick={handleUpload}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#8C6D23] hover:from-[#c29f2e] hover:to-[#7a5f1e] text-stone-950 font-bold text-xs flex items-center justify-center gap-2 shadow-md transition disabled:opacity-50"
            >
              {isUploading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Processing Cloudinary Upload...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Upload & Optimize to Cloudinary</span>
                </>
              )}
            </button>
          )}
        </div>
      )}

      {/* Status feedback */}
      {statusMsg && (
        <div
          className={`p-2.5 rounded-lg text-[11px] flex items-center gap-2 ${
            statusMsg.type === 'success'
              ? 'bg-emerald-950/60 border border-emerald-800 text-emerald-200'
              : 'bg-red-950/60 border border-red-800 text-red-200'
          }`}
        >
          {statusMsg.type === 'success' ? (
            <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
          )}
          <span>{statusMsg.text}</span>
        </div>
      )}
    </div>
  );
};

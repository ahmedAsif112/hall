import React from 'react';
import { useApp } from '../context/AppContext';
import { CheckCircle2, AlertCircle, X } from 'lucide-react';

export const Toast: React.FC = () => {
  const { toastMessage } = useApp();

  if (!toastMessage) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 max-w-md animate-in slide-in-from-bottom-5 duration-300">
      <div
        className={`flex items-start gap-3 p-4 rounded-xl shadow-2xl border backdrop-blur-md ${
          toastMessage.type === 'success'
            ? 'bg-[#0B1916]/95 border-[#D4AF37]/60 text-white shadow-amber-950/40'
            : 'bg-red-950/95 border-red-500/50 text-white shadow-red-950/40'
        }`}
      >
        {toastMessage.type === 'success' ? (
          <CheckCircle2 className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
        ) : (
          <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
        )}
        <div className="flex-1 text-xs sm:text-sm font-medium leading-snug">
          {toastMessage.text}
        </div>
      </div>
    </div>
  );
};

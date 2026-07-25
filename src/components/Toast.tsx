import React from 'react';
import { Sparkles, CheckCircle2, AlertCircle } from 'lucide-react';

interface ToastProps {
  message: string | null;
  type?: 'success' | 'info' | 'error';
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, type = 'success', onClose }) => {
  if (!message) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-bounce">
      <div
        className={`flex items-center gap-3 px-4 py-3 rounded-2xl shadow-2xl border text-xs sm:text-sm font-bold backdrop-blur-md ${
          type === 'error'
            ? 'bg-rose-950/90 border-rose-500/50 text-rose-200'
            : 'bg-slate-900/95 border-emerald-500/50 text-white shadow-emerald-500/20'
        }`}
      >
        {type === 'error' ? (
          <AlertCircle className="w-5 h-5 text-rose-400" />
        ) : (
          <Sparkles className="w-5 h-5 text-emerald-400 animate-pulse" />
        )}
        <span>{message}</span>
      </div>
    </div>
  );
};

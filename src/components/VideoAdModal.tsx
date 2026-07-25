import React, { useState, useEffect } from 'react';
import { X, PlayCircle, Sparkles, CheckCircle2, ShieldCheck } from 'lucide-react';

interface VideoAdModalProps {
  isOpen: boolean;
  onClose: () => void;
  onVideoComplete: (pointsEarned: number) => void;
}

export const VideoAdModal: React.FC<VideoAdModalProps> = ({
  isOpen,
  onClose,
  onVideoComplete,
}) => {
  const [secondsLeft, setSecondsLeft] = useState(15);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setSecondsLeft(15);
      setIsFinished(false);
      return;
    }

    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setIsFinished(true);
          onVideoComplete(200);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full overflow-hidden shadow-2xl relative text-white">
        
        {/* Header */}
        <div className="bg-slate-950 p-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <PlayCircle className="w-5 h-5 text-rose-400" />
            <span className="text-xs font-bold text-slate-300">Sponsored Brand Reel</span>
          </div>

          <div className="flex items-center gap-2">
            {!isFinished && (
              <span className="text-xs text-rose-400 bg-rose-500/10 px-2.5 py-0.5 rounded-full border border-rose-500/20 font-bold">
                {secondsLeft}s remaining
              </span>
            )}
            <button
              disabled={!isFinished}
              onClick={onClose}
              className={`p-1.5 rounded-full transition-colors ${
                isFinished ? 'bg-slate-800 text-white hover:bg-slate-700' : 'text-slate-600 cursor-not-allowed'
              }`}
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Video Player Box */}
        <div className="relative aspect-video bg-slate-950 flex flex-col items-center justify-center overflow-hidden border-b border-slate-800">
          <div className="absolute inset-0 bg-gradient-to-tr from-rose-900/40 via-purple-900/30 to-slate-950 flex flex-col items-center justify-center p-6 text-center">
            
            <div className="w-16 h-16 rounded-full bg-rose-500/20 border-2 border-rose-400 flex items-center justify-center text-rose-400 mb-3 animate-pulse">
              <PlayCircle className="w-8 h-8" />
            </div>

            <h3 className="text-sm font-black text-white">TaskEarn Daily Rewards Partner Promo</h3>
            <p className="text-[11px] text-slate-400 max-w-xs mt-1">
              "Earn free UPI Cash & Gift Vouchers daily by doing simple activities!"
            </p>

            {/* Video Progress Bar */}
            <div className="w-full bg-slate-800 h-1.5 rounded-full mt-6 overflow-hidden">
              <div
                className="bg-rose-500 h-full transition-all duration-1000 ease-linear"
                style={{ width: `${((15 - secondsLeft) / 15) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-5">
          {isFinished ? (
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 text-emerald-400 font-extrabold text-sm mb-3">
                <CheckCircle2 className="w-5 h-5" />
                <span>Video Watched! +200 Points Credited</span>
              </div>
              <button
                onClick={onClose}
                className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm shadow-lg"
              >
                Claim Points & Close
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span>Please watch until timer ends to receive your points reward.</span>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

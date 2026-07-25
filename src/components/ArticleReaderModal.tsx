import React, { useState, useEffect } from 'react';
import { X, BookOpen, Clock, CheckCircle2, Sparkles } from 'lucide-react';

interface ArticleReaderModalProps {
  isOpen: boolean;
  onClose: () => void;
  onArticleReadComplete: (pointsEarned: number) => void;
}

export const ArticleReaderModal: React.FC<ArticleReaderModalProps> = ({
  isOpen,
  onClose,
  onArticleReadComplete,
}) => {
  const [secondsLeft, setSecondsLeft] = useState(25);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setSecondsLeft(25);
      setIsFinished(false);
      return;
    }

    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setIsFinished(true);
          onArticleReadComplete(150);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full max-h-[85vh] flex flex-col overflow-hidden shadow-2xl relative text-white">
        
        {/* Header */}
        <div className="bg-slate-950 p-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-emerald-400" />
            <span className="text-xs font-bold text-slate-200">Daily Digest Reader</span>
          </div>

          <div className="flex items-center gap-2">
            {!isFinished ? (
              <span className="flex items-center gap-1 text-xs text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20 font-bold">
                <Clock className="w-3.5 h-3.5 animate-spin" />
                Read for {secondsLeft}s
              </span>
            ) : (
              <span className="text-xs text-emerald-400 font-bold bg-emerald-500/20 px-2 py-0.5 rounded-full">
                ✓ Read Complete
              </span>
            )}

            <button
              onClick={onClose}
              className="p-1.5 rounded-full bg-slate-800 hover:bg-slate-700 text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Article Content Body */}
        <div className="p-6 overflow-y-auto space-y-4 text-xs sm:text-sm text-slate-300 leading-relaxed">
          <div className="text-[10px] font-extrabold text-emerald-400 uppercase tracking-wider">Fintech & Digital Rewards</div>
          <h2 className="text-lg font-bold text-white leading-snug">
            How UPI & Digital Gift Vouchers Transformed Micro-Earnings in India
          </h2>

          <p>
            Unified Payments Interface (UPI) has made instant micro-transactions seamless across India. Today, millions of users utilize reward platforms to turn quick daily spare time into direct bank transfers or shopping gift cards.
          </p>

          <div className="p-4 bg-slate-800/60 rounded-2xl border border-slate-700 text-slate-200 font-medium my-3">
            <strong>Key Tip:</strong> Always verify your UPI ID format (e.g. <code>mobile@paytm</code> or <code>username@okaxis</code>) before submitting payout requests to ensure zero delay!
          </div>

          <p>
            Digital vouchers from brands like Amazon, Flipkart, Zomato, and Swiggy offer 100% face-value redemptions without transaction fees. Claiming vouchers provides codes instantly without waiting for bank clearance queues.
          </p>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-950 border-t border-slate-800">
          {isFinished ? (
            <button
              onClick={onClose}
              className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm shadow-lg flex items-center justify-center gap-1.5"
            >
              <Sparkles className="w-4 h-4" />
              <span>Claim +150 Points & Close</span>
            </button>
          ) : (
            <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
              <div
                className="bg-emerald-500 h-full transition-all duration-1000 ease-linear"
                style={{ width: `${((25 - secondsLeft) / 25) * 100}%` }}
              />
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

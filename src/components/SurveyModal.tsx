import React, { useState } from 'react';
import { X, FileText, CheckCircle2, Sparkles } from 'lucide-react';

interface SurveyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSurveyComplete: (pointsEarned: number) => void;
}

export const SurveyModal: React.FC<SurveyModalProps> = ({
  isOpen,
  onClose,
  onSurveyComplete,
}) => {
  const [step, setStep] = useState(1);
  const [q1Rating, setQ1Rating] = useState<number | null>(null);
  const [q2Preference, setQ2Preference] = useState<string>('');
  const [isDone, setIsDone] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = () => {
    setIsDone(true);
    onSurveyComplete(300);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full overflow-hidden shadow-2xl relative text-white">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 to-blue-600 p-5 relative flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-indigo-200" />
            <h2 className="text-lg font-black text-white">Quick Experience Survey</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-black/20 hover:bg-black/40 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!isDone ? (
          <div className="p-6">
            {step === 1 ? (
              <div>
                <span className="text-[10px] font-extrabold text-indigo-400 uppercase tracking-wider">Step 1 of 2</span>
                <h3 className="text-base font-bold text-white mt-1 mb-4">
                  How satisfied are you with the task earning speed and payout choices?
                </h3>

                <div className="grid grid-cols-5 gap-2 mb-6">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      onClick={() => setQ1Rating(star)}
                      className={`py-3 rounded-xl font-black text-sm border transition-all ${
                        q1Rating === star
                          ? 'bg-indigo-500 text-white border-indigo-400 shadow-lg shadow-indigo-500/25'
                          : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      {star} ★
                    </button>
                  ))}
                </div>

                <button
                  disabled={!q1Rating}
                  onClick={() => setStep(2)}
                  className={`w-full py-3 rounded-xl font-black text-sm transition-all ${
                    !q1Rating
                      ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
                      : 'bg-indigo-500 hover:bg-indigo-400 text-white shadow-lg'
                  }`}
                >
                  Next Step →
                </button>
              </div>
            ) : (
              <div>
                <span className="text-[10px] font-extrabold text-indigo-400 uppercase tracking-wider">Step 2 of 2</span>
                <h3 className="text-base font-bold text-white mt-1 mb-4">
                  Which payout option do you use most frequently?
                </h3>

                <div className="space-y-2 mb-6">
                  {['UPI Direct Transfer (GPay / PhonePe / Paytm)', 'Amazon Pay Gift Voucher', 'Google Play Redeem Codes', 'Food Vouchers (Zomato / Swiggy)'].map((opt) => (
                    <button
                      key={opt}
                      onClick={() => setQ2Preference(opt)}
                      className={`w-full p-3 rounded-xl text-left text-xs font-semibold border transition-all ${
                        q2Preference === opt
                          ? 'bg-indigo-500/20 border-indigo-400 text-white'
                          : 'bg-slate-800/40 border-slate-700/60 text-slate-300 hover:bg-slate-800'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>

                <button
                  disabled={!q2Preference}
                  onClick={handleSubmit}
                  className={`w-full py-3 rounded-xl font-black text-sm transition-all ${
                    !q2Preference
                      ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
                      : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-lg'
                  }`}
                >
                  Submit & Earn +300 Points
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="p-8 text-center">
            <CheckCircle2 className="w-16 h-16 text-emerald-400 mx-auto mb-3" />
            <h3 className="text-xl font-black text-white">Thank You for Feedback!</h3>
            <p className="text-xs text-slate-400 my-2">Your responses help us improve TaskEarn.</p>
            <div className="inline-flex items-center gap-1 px-4 py-2 bg-emerald-500/20 text-emerald-400 rounded-xl font-extrabold text-sm border border-emerald-500/30 my-3">
              <Sparkles className="w-4 h-4" />
              <span>+300 Points Credited</span>
            </div>
            <button
              onClick={onClose}
              className="w-full mt-4 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm"
            >
              Done
            </button>
          </div>
        )}

      </div>
    </div>
  );
};

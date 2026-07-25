import React, { useState } from 'react';
import { X, Share2, Copy, Check, Gift, Sparkles, UserPlus } from 'lucide-react';

interface ReferralModalProps {
  isOpen: boolean;
  onClose: () => void;
  referralCode: string;
  onClaimFriendCode: (code: string) => boolean;
}

export const ReferralModal: React.FC<ReferralModalProps> = ({
  isOpen,
  onClose,
  referralCode,
  onClaimFriendCode,
}) => {
  const [copied, setCopied] = useState(false);
  const [friendCodeInput, setFriendCodeInput] = useState('');
  const [friendCodeError, setFriendCodeError] = useState<string | null>(null);
  const [friendCodeSuccess, setFriendCodeSuccess] = useState(false);

  if (!isOpen) return null;

  const handleCopyCode = () => {
    navigator.clipboard.writeText(referralCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleClaimFriend = () => {
    setFriendCodeError(null);
    if (!friendCodeInput.trim()) {
      setFriendCodeError('Please enter a valid referral code.');
      return;
    }

    if (friendCodeInput.trim().toUpperCase() === referralCode.toUpperCase()) {
      setFriendCodeError('You cannot use your own referral code!');
      return;
    }

    const success = onClaimFriendCode(friendCodeInput.trim());
    if (success) {
      setFriendCodeSuccess(true);
    } else {
      setFriendCodeError('Referral code already claimed or invalid.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full overflow-hidden shadow-2xl relative text-white">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 p-5 relative flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
              <Share2 className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-black text-white">Refer & Earn Rewards</h2>
              <p className="text-xs text-amber-100 font-medium">Get 200 pts for every friend who joins!</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-black/20 hover:bg-black/40 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          
          {/* Your Referral Code Box */}
          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-center">
            <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block mb-1">
              Your Unique Invite Code
            </span>
            <div className="flex items-center justify-center gap-3 my-2">
              <span className="font-mono text-2xl font-black text-amber-400 tracking-wider">
                {referralCode}
              </span>
              <button
                onClick={handleCopyCode}
                className="p-2 rounded-xl bg-amber-500/20 text-amber-300 hover:bg-amber-500/30 transition-colors"
                title="Copy Code"
              >
                {copied ? <Check className="w-5 h-5 text-emerald-400" /> : <Copy className="w-5 h-5" />}
              </button>
            </div>
            <p className="text-[11px] text-slate-400">
              Share code with friends. Both of you earn <strong className="text-amber-400">+200 Points (₹2)</strong> instantly upon first login!
            </p>
          </div>

          {/* Enter Friend's Code */}
          <div className="bg-slate-800/60 p-4 rounded-2xl border border-slate-700">
            <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <UserPlus className="w-4 h-4 text-amber-400" />
              <span>Have a Friend's Invite Code?</span>
            </h3>

            {!friendCodeSuccess ? (
              <div className="space-y-2">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={friendCodeInput}
                    onChange={(e) => {
                      setFriendCodeInput(e.target.value);
                      setFriendCodeError(null);
                    }}
                    placeholder="Enter Code (e.g. TASK2026)"
                    className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs font-mono text-white placeholder-slate-500 uppercase focus:outline-none focus:border-amber-400"
                  />
                  <button
                    onClick={handleClaimFriend}
                    className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs rounded-xl shadow transition-all"
                  >
                    Claim 200 Pts
                  </button>
                </div>
                {friendCodeError && (
                  <p className="text-[11px] text-rose-400 font-medium">{friendCodeError}</p>
                )}
              </div>
            ) : (
              <div className="bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 p-3 rounded-xl text-xs font-bold flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                <span>Friend Referral Claimed! +200 Points Credited</span>
              </div>
            )}
          </div>

          <button
            onClick={onClose}
            className="w-full py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm"
          >
            Close
          </button>

        </div>

      </div>
    </div>
  );
};

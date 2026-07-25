import React, { useState } from 'react';
import { X, User, Building2, Shield, Trophy, Check, ArrowUpRight, Award, Edit3, Save } from 'lucide-react';
import { UserState } from '../types';
import { POINTS_TO_INR_RATIO } from '../data/initialData';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  userState: UserState;
  onSaveUpiId: (newUpi: string) => void;
  onResetData: () => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({
  isOpen,
  onClose,
  userState,
  onSaveUpiId,
  onResetData,
}) => {
  const [upiInput, setUpiInput] = useState(userState.profile.upiId || '');
  const [isEditingUpi, setIsEditingUpi] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSave = () => {
    onSaveUpiId(upiInput.trim());
    setIsEditingUpi(false);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full overflow-hidden shadow-2xl relative text-white">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 p-6 relative border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <User className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-black text-white">{userState.profile.name}</h2>
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <span>Member Tier:</span>
                <span className="text-amber-400 font-bold bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20">
                  {userState.tier}
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-slate-800 hover:bg-slate-700 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          
          {/* Earnings Summary Grid */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800">
              <span className="text-[10px] text-slate-400 font-bold uppercase">Lifetime Points</span>
              <div className="text-xl font-black text-emerald-400 mt-0.5">
                {userState.totalPointsEarned.toLocaleString()}
              </div>
              <span className="text-[10px] text-slate-500">≈ ₹{(userState.totalPointsEarned / POINTS_TO_INR_RATIO).toFixed(2)}</span>
            </div>

            <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800">
              <span className="text-[10px] text-slate-400 font-bold uppercase">Total Withdrawn</span>
              <div className="text-xl font-black text-cyan-400 mt-0.5">
                ₹{userState.totalWithdrawnInr}.00
              </div>
              <span className="text-[10px] text-slate-500">In Bank & Vouchers</span>
            </div>
          </div>

          {/* Default UPI ID Settings */}
          <div className="bg-slate-800/60 p-4 rounded-2xl border border-slate-700">
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                <Building2 className="w-4 h-4 text-emerald-400" />
                <span>Primary Withdrawal UPI ID</span>
              </label>

              {!isEditingUpi ? (
                <button
                  onClick={() => setIsEditingUpi(true)}
                  className="text-xs text-emerald-400 hover:text-emerald-300 font-semibold flex items-center gap-1"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Edit</span>
                </button>
              ) : (
                <button
                  onClick={handleSave}
                  className="text-xs text-emerald-400 hover:text-emerald-300 font-bold flex items-center gap-1 bg-emerald-500/20 px-2 py-0.5 rounded-lg border border-emerald-500/30"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Save</span>
                </button>
              )}
            </div>

            {!isEditingUpi ? (
              <div className="font-mono text-xs text-white bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                {userState.profile.upiId || 'Not set yet'}
              </div>
            ) : (
              <input
                type="text"
                value={upiInput}
                onChange={(e) => setUpiInput(e.target.value)}
                placeholder="e.g. username@okaxis or mobile@paytm"
                className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-xs text-white font-mono focus:outline-none focus:border-emerald-400"
              />
            )}

            {saveSuccess && (
              <p className="text-[11px] text-emerald-400 font-semibold mt-1">✓ Saved as default UPI handle!</p>
            )}
          </div>

          {/* Account Details */}
          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2 text-xs">
            <div className="flex justify-between text-slate-400">
              <span>Email:</span>
              <span className="text-slate-200 font-mono">{userState.profile.email}</span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>Invite Code:</span>
              <span className="text-amber-400 font-mono font-bold">{userState.profile.referralCode}</span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>Joined:</span>
              <span className="text-slate-300">{userState.profile.joinedDate}</span>
            </div>
          </div>

          {/* Reset Demo Data option */}
          <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
            <button
              onClick={onResetData}
              className="text-xs text-slate-500 hover:text-rose-400 underline transition-colors"
            >
              Reset App Local Demo Data
            </button>
            <button
              onClick={onClose}
              className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs rounded-xl"
            >
              Close
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};

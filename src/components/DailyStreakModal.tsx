import React from 'react';
import { X, Flame, Check, Sparkles, Gift } from 'lucide-react';
import { DAILY_STREAK_DAYS } from '../data/initialData';

interface DailyStreakModalProps {
  isOpen: boolean;
  onClose: () => void;
  streakCount: number;
  lastCheckInDate: string | null;
  onClaimDailyCheckIn: (points: number) => void;
}

export const DailyStreakModal: React.FC<DailyStreakModalProps> = ({
  isOpen,
  onClose,
  streakCount,
  lastCheckInDate,
  onClaimDailyCheckIn,
}) => {
  if (!isOpen) return null;

  const today = new Date().toISOString().split('T')[0];
  const isAlreadyClaimedToday = lastCheckInDate === today;
  const currentDayInCycle = ((streakCount - 1) % 7) + 1;

  const handleClaim = (points: number) => {
    if (isAlreadyClaimedToday) return;
    onClaimDailyCheckIn(points);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white border border-slate-200 rounded-lg max-w-md w-full overflow-hidden shadow-2xl relative text-slate-900">
        
        {/* Header decoration */}
        <div className="bg-slate-900 p-6 relative text-white">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded hover:bg-slate-800 text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded bg-amber-500 flex items-center justify-center text-slate-900">
              <Flame className="w-6 h-6 fill-slate-900 text-slate-900" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white uppercase tracking-tight">Daily Streak Quest</h2>
              <p className="text-xs text-slate-300">
                Check in 7 consecutive days to unlock VIP bonus multipliers!
              </p>
            </div>
          </div>

          <div className="mt-4 bg-slate-800 rounded p-3 flex items-center justify-between text-xs font-semibold text-slate-200">
            <span>Current Momentum: <strong className="text-amber-400 font-mono text-sm">{streakCount} Days</strong></span>
            {isAlreadyClaimedToday ? (
              <span className="text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/30 uppercase text-[10px]">
                ✓ Claimed Today
              </span>
            ) : (
              <span className="text-amber-300 bg-amber-950/60 px-2 py-0.5 rounded border border-amber-500/30 uppercase text-[10px]">
                Ready to Claim!
              </span>
            )}
          </div>
        </div>

        {/* 7 Day Grid */}
        <div className="p-6">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">
            7-Day Check-in Board
          </h3>

          <div className="grid grid-cols-4 gap-2.5 mb-6">
            {DAILY_STREAK_DAYS.map((item) => {
              const isPastDay = item.day < currentDayInCycle || (item.day === currentDayInCycle && isAlreadyClaimedToday);
              const isToday = item.day === currentDayInCycle && !isAlreadyClaimedToday;

              return (
                <div
                  key={item.day}
                  className={`relative flex flex-col items-center justify-between p-3 rounded border transition-colors text-center ${
                    isPastDay
                      ? 'bg-slate-50 border-slate-200 text-slate-400'
                      : isToday
                      ? 'bg-indigo-50 border-indigo-600 text-slate-900 shadow-xs'
                      : 'bg-white border-slate-200 text-slate-600'
                  } ${item.day === 7 ? 'col-span-2 bg-amber-50 border-amber-300' : ''}`}
                >
                  <div className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">
                    Day {item.day}
                  </div>

                  <div className="my-2">
                    {isPastDay ? (
                      <div className="w-6 h-6 rounded bg-emerald-100 flex items-center justify-center text-emerald-700 mx-auto">
                        <Check className="w-4 h-4" />
                      </div>
                    ) : item.day === 7 ? (
                      <Gift className="w-6 h-6 text-amber-600 mx-auto" />
                    ) : (
                      <Sparkles className={`w-5 h-5 mx-auto ${isToday ? 'text-indigo-600' : 'text-slate-400'}`} />
                    )}
                  </div>

                  <div>
                    <div className="text-xs font-mono font-bold text-indigo-600">+{item.points} PTS</div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Action Button */}
          <button
            disabled={isAlreadyClaimedToday}
            onClick={() => {
              const currentDayConfig = DAILY_STREAK_DAYS.find(d => d.day === currentDayInCycle) || DAILY_STREAK_DAYS[0];
              handleClaim(currentDayConfig.points);
            }}
            className={`w-full py-3.5 rounded text-xs font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-2 cursor-pointer ${
              isAlreadyClaimedToday
                ? 'bg-slate-100 text-slate-500 border border-slate-200 cursor-not-allowed'
                : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs'
            }`}
          >
            {isAlreadyClaimedToday ? (
              <>
                <Check className="w-4 h-4" />
                <span>Claimed for Today</span>
              </>
            ) : (
              <>
                <Flame className="w-4 h-4" />
                <span>Claim Day {currentDayInCycle} Bonus (+{DAILY_STREAK_DAYS.find(d => d.day === currentDayInCycle)?.points || 50} PTS)</span>
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );

};

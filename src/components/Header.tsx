import React from 'react';
import { Wallet, Flame, ArrowUpRight, Gift, Trophy, RefreshCw, User, Share2 } from 'lucide-react';
import { POINTS_TO_INR_RATIO } from '../data/initialData';

interface HeaderProps {
  pointsBalance: number;
  streakCount: number;
  onOpenWithdraw: () => void;
  onOpenStreak: () => void;
  onOpenLeaderboard: () => void;
  onOpenReferral: () => void;
  onOpenProfile: () => void;
  onAddTestPoints: () => void;
  activeTab: 'tasks' | 'withdraw' | 'history' | 'leaderboard';
  setActiveTab: (tab: 'tasks' | 'withdraw' | 'history' | 'leaderboard') => void;
}

export const Header: React.FC<HeaderProps> = ({
  pointsBalance,
  streakCount,
  onOpenWithdraw,
  onOpenStreak,
  onOpenLeaderboard,
  onOpenReferral,
  onOpenProfile,
  onAddTestPoints,
  activeTab,
  setActiveTab,
}) => {
  const amountInInr = (pointsBalance / POINTS_TO_INR_RATIO).toFixed(2);

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-slate-200 text-slate-900 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-2 sm:gap-4">
          
          {/* Brand Logo & Geometric Diamond Icon */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('tasks')}>
            <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center flex-none shadow-sm">
              <div className="w-5 h-5 border-2 border-white rotate-45 transition-transform group-hover:rotate-90"></div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-bold text-lg sm:text-xl tracking-tight text-slate-900 uppercase">
                  Alora
                </h1>
                <span className="px-2 py-0.5 text-[10px] font-bold tracking-wider uppercase bg-indigo-50 text-indigo-700 border border-indigo-200 rounded">
                  UPI & Vouchers
                </span>
              </div>
              <p className="text-xs text-slate-500 hidden sm:block">
                Complete daily quests • Instant bank payouts
              </p>
            </div>
          </div>

          {/* Right Section: Balance & Avatar */}
          <div className="flex items-center gap-3 sm:gap-5">

            {/* Streak Counter Badge */}
            <button
              onClick={onOpenStreak}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-800 transition-colors text-xs font-bold uppercase tracking-wider"
              title="Daily Check-in Streak"
            >
              <Flame className="w-4 h-4 fill-amber-500 text-amber-600" />
              <span>{streakCount}D Streak</span>
            </button>

            {/* Wallet Balance Display */}
            <div
              onClick={onOpenWithdraw}
              className="group flex flex-col items-end cursor-pointer px-2 py-1 rounded hover:bg-slate-50 transition-colors"
            >
              <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-widest">Wallet Balance</span>
              <div className="flex items-baseline gap-1.5">
                <span className="text-lg sm:text-xl font-mono font-bold text-slate-900">
                  {pointsBalance.toLocaleString()} PTS
                </span>
                <span className="text-xs font-mono font-medium text-indigo-600">
                  (₹{amountInInr})
                </span>
              </div>
            </div>

            {/* Withdraw Button */}
            <button
              onClick={onOpenWithdraw}
              className="hidden sm:flex items-center gap-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded uppercase tracking-wider transition-colors shadow-xs"
            >
              <span>Withdraw</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            {/* User Avatar & Utility Actions */}
            <div className="flex items-center gap-1 sm:gap-2 border-l border-slate-200 pl-3">
              <button
                onClick={onOpenReferral}
                className="p-2 rounded hover:bg-slate-100 text-slate-600 hover:text-indigo-600 transition-colors"
                title="Refer Friends"
              >
                <Share2 className="w-4 h-4" />
              </button>
              <button
                onClick={onAddTestPoints}
                className="p-1.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 border border-slate-200 transition-colors"
                title="Add +1,000 Test Points"
              >
                <RefreshCw className="w-3 h-3 text-indigo-600" />
                <span className="hidden lg:inline">+1k Demo</span>
              </button>
              <div
                onClick={onOpenProfile}
                className="w-10 h-10 rounded-full bg-slate-100 border-2 border-slate-200 flex items-center justify-center cursor-pointer hover:border-indigo-600 transition-colors shadow-xs ml-1"
                title="User Profile"
              >
                <span className="text-slate-800 font-bold text-xs font-mono">BA</span>
              </div>
            </div>

          </div>
        </div>

        {/* Navigation Tabs Bar with Geometric Dot Markers */}
        <div className="flex items-center gap-8 sm:gap-12 border-t border-slate-200 overflow-x-auto py-2.5">
          <button
            onClick={() => setActiveTab('tasks')}
            className="flex items-center gap-2 group whitespace-nowrap cursor-pointer"
          >
            <div className={`w-1.5 h-1.5 rounded-full ${activeTab === 'tasks' ? 'bg-indigo-600' : 'bg-transparent'}`} />
            <span className={`text-[11px] sm:text-xs font-bold uppercase tracking-widest ${
              activeTab === 'tasks' ? 'text-slate-900' : 'text-slate-400 hover:text-slate-900'
            }`}>
              Daily Quests
            </span>
          </button>

          <button
            onClick={() => {
              setActiveTab('withdraw');
              onOpenWithdraw();
            }}
            className="flex items-center gap-2 group whitespace-nowrap cursor-pointer"
          >
            <div className={`w-1.5 h-1.5 rounded-full ${activeTab === 'withdraw' ? 'bg-indigo-600' : 'bg-transparent'}`} />
            <span className={`text-[11px] sm:text-xs font-bold uppercase tracking-widest ${
              activeTab === 'withdraw' ? 'text-slate-900' : 'text-slate-400 hover:text-slate-900'
            }`}>
              Withdrawal Hub
            </span>
          </button>

          <button
            onClick={() => setActiveTab('history')}
            className="flex items-center gap-2 group whitespace-nowrap cursor-pointer"
          >
            <div className={`w-1.5 h-1.5 rounded-full ${activeTab === 'history' ? 'bg-indigo-600' : 'bg-transparent'}`} />
            <span className={`text-[11px] sm:text-xs font-bold uppercase tracking-widest ${
              activeTab === 'history' ? 'text-slate-900' : 'text-slate-400 hover:text-slate-900'
            }`}>
              Transaction Logs
            </span>
          </button>

          <button
            onClick={() => setActiveTab('leaderboard')}
            className="flex items-center gap-2 group whitespace-nowrap cursor-pointer"
          >
            <div className={`w-1.5 h-1.5 rounded-full ${activeTab === 'leaderboard' ? 'bg-indigo-600' : 'bg-transparent'}`} />
            <span className={`text-[11px] sm:text-xs font-bold uppercase tracking-widest ${
              activeTab === 'leaderboard' ? 'text-slate-900' : 'text-slate-400 hover:text-slate-900'
            }`}>
              Leaderboard
            </span>
          </button>
        </div>

      </div>
    </header>
  );
};

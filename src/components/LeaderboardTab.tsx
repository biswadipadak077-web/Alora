import React from 'react';
import { LeaderboardUser } from '../types';
import { Trophy, Medal, Crown, Flame, Award } from 'lucide-react';

interface LeaderboardTabProps {
  leaderboard: LeaderboardUser[];
  currentUserPoints: number;
}

export const LeaderboardTab: React.FC<LeaderboardTabProps> = ({
  leaderboard,
  currentUserPoints,
}) => {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* Banner */}
      <div className="bg-gradient-to-r from-amber-600 via-orange-600 to-amber-500 rounded-3xl p-6 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-amber-200 text-xs font-extrabold uppercase tracking-wider mb-1">
              <Crown className="w-4 h-4 text-amber-300" />
              Top Earners League
            </div>
            <h2 className="text-2xl font-black text-white">Daily & Weekly Leaderboard</h2>
            <p className="text-xs text-amber-100 mt-1 max-w-md">
              Top 3 users on the leaderboard receive exclusive monthly bonus UPI vouchers!
            </p>
          </div>

          <div className="bg-black/20 backdrop-blur-md rounded-2xl p-4 border border-white/20 text-center self-stretch sm:self-auto">
            <div className="text-[10px] text-amber-200 font-bold uppercase">Your Rank</div>
            <div className="text-2xl font-black text-white">#6</div>
            <div className="text-[11px] text-amber-200 font-semibold">{currentUserPoints.toLocaleString()} pts</div>
          </div>
        </div>
      </div>

      {/* Top 3 Winners Podium */}
      <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-4">
        {/* Rank 2 */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 text-center flex flex-col items-center justify-end relative shadow-lg">
          <div className="w-12 h-12 rounded-full border-2 border-slate-400 overflow-hidden mb-2 relative">
            <img src={leaderboard[1].avatar} alt={leaderboard[1].name} className="w-full h-full object-cover" />
            <span className="absolute -bottom-1 -right-1 bg-slate-400 text-slate-950 font-black text-[10px] w-5 h-5 rounded-full flex items-center justify-center">
              2
            </span>
          </div>
          <h3 className="font-bold text-xs sm:text-sm text-white truncate max-w-full">{leaderboard[1].name}</h3>
          <p className="text-xs font-black text-emerald-400 mt-0.5">{leaderboard[1].pointsEarned.toLocaleString()} pts</p>
          <span className="text-[10px] text-slate-400">₹{leaderboard[1].totalWithdrawnInr} Withdrawn</span>
        </div>

        {/* Rank 1 (Tallest) */}
        <div className="bg-gradient-to-b from-amber-500/10 to-slate-900 border-2 border-amber-400/70 rounded-2xl p-4 text-center flex flex-col items-center justify-end relative shadow-xl shadow-amber-500/10 scale-105">
          <Crown className="w-6 h-6 text-amber-400 absolute -top-3 animate-bounce" />
          <div className="w-14 h-14 rounded-full border-2 border-amber-400 overflow-hidden mb-2 relative">
            <img src={leaderboard[0].avatar} alt={leaderboard[0].name} className="w-full h-full object-cover" />
            <span className="absolute -bottom-1 -right-1 bg-amber-400 text-slate-950 font-black text-[10px] w-5 h-5 rounded-full flex items-center justify-center">
              1
            </span>
          </div>
          <h3 className="font-black text-xs sm:text-base text-white truncate max-w-full">{leaderboard[0].name}</h3>
          <p className="text-sm font-black text-amber-400 mt-0.5">{leaderboard[0].pointsEarned.toLocaleString()} pts</p>
          <span className="text-[10px] text-amber-200">₹{leaderboard[0].totalWithdrawnInr} Withdrawn</span>
        </div>

        {/* Rank 3 */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 text-center flex flex-col items-center justify-end relative shadow-lg">
          <div className="w-12 h-12 rounded-full border-2 border-amber-700 overflow-hidden mb-2 relative">
            <img src={leaderboard[2].avatar} alt={leaderboard[2].name} className="w-full h-full object-cover" />
            <span className="absolute -bottom-1 -right-1 bg-amber-700 text-white font-black text-[10px] w-5 h-5 rounded-full flex items-center justify-center">
              3
            </span>
          </div>
          <h3 className="font-bold text-xs sm:text-sm text-white truncate max-w-full">{leaderboard[2].name}</h3>
          <p className="text-xs font-black text-emerald-400 mt-0.5">{leaderboard[2].pointsEarned.toLocaleString()} pts</p>
          <span className="text-[10px] text-slate-400">₹{leaderboard[2].totalWithdrawnInr} Withdrawn</span>
        </div>
      </div>

      {/* Full Leaderboard List */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-4 sm:p-6 shadow-xl space-y-3">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Full Rankings</h3>

        {leaderboard.map((user) => (
          <div
            key={user.rank}
            className={`p-3.5 rounded-2xl border flex items-center justify-between gap-3 transition-all ${
              user.isCurrentUser
                ? 'bg-emerald-500/10 border-emerald-500/40'
                : 'bg-slate-950/60 border-slate-800'
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="font-black text-sm text-slate-400 w-6 text-center">#{user.rank}</span>
              <img src={user.avatar} alt={user.name} className="w-9 h-9 rounded-full object-cover border border-slate-700" />
              <div>
                <div className="font-bold text-sm text-white flex items-center gap-2">
                  <span>{user.name}</span>
                  {user.isCurrentUser && (
                    <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-500/30">
                      You
                    </span>
                  )}
                </div>
                <div className="text-[10px] text-slate-400">Badge: {user.badge} Tier</div>
              </div>
            </div>

            <div className="text-right">
              <div className="font-black text-sm text-emerald-400">{user.pointsEarned.toLocaleString()} pts</div>
              <div className="text-[10px] text-slate-400 font-medium">₹{user.totalWithdrawnInr} Paid Out</div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

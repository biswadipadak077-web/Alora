import React, { useState } from 'react';
import { X, Disc, Sparkles, Trophy } from 'lucide-react';
import confetti from 'canvas-confetti';

interface SpinWheelModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSpinComplete: (pointsEarned: number) => void;
}

const WHEEL_SEGMENTS = [
  { label: '50 Pts', points: 50, color: 'bg-emerald-600' },
  { label: '100 Pts', points: 100, color: 'bg-cyan-600' },
  { label: '250 Pts', points: 250, color: 'bg-indigo-600' },
  { label: '500 Pts', points: 500, color: 'bg-purple-600' },
  { label: 'JACKPOT 1000', points: 1000, color: 'bg-gradient-to-r from-amber-500 to-rose-500' },
  { label: '150 Pts', points: 150, color: 'bg-teal-600' },
];

export const SpinWheelModal: React.FC<SpinWheelModalProps> = ({
  isOpen,
  onClose,
  onSpinComplete,
}) => {
  const [rotationDegree, setRotationDegree] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [wonPoints, setWonPoints] = useState<number | null>(null);

  if (!isOpen) return null;

  const handleSpin = () => {
    if (isSpinning || wonPoints !== null) return;

    setIsSpinning(true);

    // Pick a random segment index (0 to 5) with favorable odds for 250-500 pts
    const randomIndex = Math.floor(Math.random() * WHEEL_SEGMENTS.length);
    const selectedSegment = WHEEL_SEGMENTS[randomIndex];

    // Segment size in degrees = 360 / 6 = 60 degrees
    const segmentAngle = 360 / WHEEL_SEGMENTS.length;
    // Extra full turns (e.g. 5 full spins = 1800 deg)
    const extraSpins = 360 * 5;
    // Calculate final angle pointing to pointer at top (270 deg)
    const targetAngle = extraSpins + (360 - randomIndex * segmentAngle - segmentAngle / 2);

    setRotationDegree(targetAngle);

    setTimeout(() => {
      setIsSpinning(false);
      setWonPoints(selectedSegment.points);
      onSpinComplete(selectedSegment.points);

      // Trigger confetti!
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
      });
    }, 4000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full overflow-hidden shadow-2xl relative text-white text-center">
        
        {/* Top Header */}
        <div className="bg-gradient-to-r from-amber-600 to-orange-600 p-5 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-full bg-black/20 hover:bg-black/40 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center justify-center gap-2">
            <Disc className="w-6 h-6 text-amber-200 animate-spin" style={{ animationDuration: '6s' }} />
            <h2 className="text-xl font-black text-white">Daily Lucky Spin</h2>
          </div>
          <p className="text-xs text-amber-100 mt-1">Spin to win up to 1,000 Points instantly!</p>
        </div>

        <div className="p-6 flex flex-col items-center">
          {/* Wheel Pointer Indicator */}
          <div className="relative z-10 -mb-4">
            <div className="w-0 h-0 border-l-[14px] border-l-transparent border-r-[14px] border-r-transparent border-t-[22px] border-t-amber-400 drop-shadow-md"></div>
          </div>

          {/* Spin Wheel Canvas/CSS Container */}
          <div className="relative w-64 h-64 sm:w-72 sm:h-72 my-4 rounded-full border-8 border-slate-800 shadow-2xl overflow-hidden bg-slate-950 flex items-center justify-center">
            
            <div
              className="w-full h-full rounded-full relative transition-all duration-[4000ms] ease-[cubic-bezier(0.15,0.9,0.2,1)]"
              style={{ transform: `rotate(${rotationDegree}deg)` }}
            >
              {WHEEL_SEGMENTS.map((seg, idx) => {
                const rotateDeg = idx * 60;
                return (
                  <div
                    key={idx}
                    className="absolute w-1/2 h-1/2 top-0 right-0 origin-bottom-left flex items-center justify-center text-xs font-black text-white p-2 border-r border-slate-900/40"
                    style={{
                      transform: `rotate(${rotateDeg}deg) skewY(-30deg)`,
                      background: idx % 2 === 0 ? 'rgba(16, 185, 129, 0.9)' : 'rgba(14, 165, 233, 0.9)',
                    }}
                  >
                    <span
                      className="transform rotate-45 -skew-y-[-30deg] font-extrabold tracking-tight text-white drop-shadow-sm whitespace-nowrap text-[11px]"
                    >
                      {seg.label}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Center Cap */}
            <div className="absolute w-14 h-14 bg-slate-900 border-4 border-amber-400 rounded-full flex items-center justify-center shadow-lg z-20">
              <Sparkles className="w-6 h-6 text-amber-400 animate-pulse" />
            </div>
          </div>

          {/* Won Points Result Box or Spin Button */}
          {wonPoints !== null ? (
            <div className="w-full bg-slate-800/80 border border-slate-700 rounded-2xl p-4 my-2 text-center animate-fadeIn">
              <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Congratulations! You Won</div>
              <div className="text-2xl font-black text-amber-400 flex items-center justify-center gap-1 my-1">
                <Trophy className="w-6 h-6 text-amber-400" />
                <span>+{wonPoints} Points</span>
              </div>
              <button
                onClick={onClose}
                className="w-full mt-3 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm shadow-lg shadow-emerald-500/20"
              >
                Claim Points & Close
              </button>
            </div>
          ) : (
            <button
              disabled={isSpinning}
              onClick={handleSpin}
              className={`w-full py-3.5 rounded-2xl font-black text-sm transition-all shadow-xl ${
                isSpinning
                  ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
                  : 'bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 shadow-amber-500/25 transform active:scale-95'
              }`}
            >
              {isSpinning ? 'Spinning Wheel...' : 'SPIN THE WHEEL!'}
            </button>
          )}

        </div>

      </div>
    </div>
  );
};

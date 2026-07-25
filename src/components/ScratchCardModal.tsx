import React, { useState, useRef, useEffect } from 'react';
import { X, Sparkles, Gift, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';

interface ScratchCardModalProps {
  isOpen: boolean;
  onClose: () => void;
  onScratchComplete: (pointsEarned: number) => void;
}

export const ScratchCardModal: React.FC<ScratchCardModalProps> = ({
  isOpen,
  onClose,
  onScratchComplete,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const [rewardPoints] = useState(() => Math.floor(Math.random() * 100) + 120); // 120 - 220 points
  const [isScratching, setIsScratching] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setIsRevealed(false);
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Draw scratch coating
    ctx.fillStyle = '#334155';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw pattern text on coating
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 16px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('SCRATCH HERE', canvas.width / 2, canvas.height / 2);
  }, [isOpen]);

  if (!isOpen) return null;

  const scratch = (x: number, y: number) => {
    const canvas = canvasRef.current;
    if (!canvas || isRevealed) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();

    checkScratchPercentage();
  };

  const checkScratchPercentage = () => {
    const canvas = canvasRef.current;
    if (!canvas || isRevealed) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const pixels = imageData.data;
    let transparentPixels = 0;

    for (let i = 3; i < pixels.length; i += 4) {
      if (pixels[i] === 0) {
        transparentPixels++;
      }
    }

    const percentage = (transparentPixels / (pixels.length / 4)) * 100;

    if (percentage > 40 && !isRevealed) {
      setIsRevealed(true);
      onScratchComplete(rewardPoints);

      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 },
      });
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isScratching) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    scratch(x, y);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const touch = e.touches[0];
    const x = touch.clientX - rect.left;
    const y = touch.clientY - rect.top;
    scratch(x, y);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full overflow-hidden shadow-2xl relative text-white text-center">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-indigo-600 p-5 relative flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-purple-200" />
            <h2 className="text-lg font-black text-white">Daily Scratch Card</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-black/20 hover:bg-black/40 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 flex flex-col items-center">
          <p className="text-xs text-slate-300 mb-4">
            Use your finger or mouse to scratch the card below and reveal your reward!
          </p>

          {/* Card Frame */}
          <div className="relative w-64 h-40 rounded-2xl bg-gradient-to-br from-purple-900/60 to-slate-950 border-2 border-purple-500/40 p-4 flex flex-col items-center justify-center shadow-xl overflow-hidden mb-6">
            
            {/* Hidden Secret Content Under Coating */}
            <div className="text-center">
              <Gift className="w-8 h-8 text-amber-400 mx-auto animate-bounce mb-1" />
              <div className="text-xs text-slate-300 font-medium">YOU WON</div>
              <div className="text-2xl font-black text-amber-400">+{rewardPoints} Points</div>
              <div className="text-[10px] text-emerald-400 font-semibold">≈ ₹{(rewardPoints / 100).toFixed(2)} INR</div>
            </div>

            {/* Canvas Scratch Coating Layer */}
            {!isRevealed && (
              <canvas
                ref={canvasRef}
                width={256}
                height={160}
                onMouseDown={() => setIsScratching(true)}
                onMouseUp={() => setIsScratching(false)}
                onMouseLeave={() => setIsScratching(false)}
                onMouseMove={handleMouseMove}
                onTouchStart={() => setIsScratching(true)}
                onTouchEnd={() => setIsScratching(false)}
                onTouchMove={handleTouchMove}
                className="absolute inset-0 cursor-crosshair rounded-2xl"
              />
            )}
          </div>

          {/* Status or Exit button */}
          {isRevealed ? (
            <div className="w-full">
              <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-emerald-400 bg-emerald-500/10 py-2 rounded-xl border border-emerald-500/30 mb-3">
                <CheckCircle2 className="w-4 h-4" />
                <span>Card Revealed! Points Added</span>
              </div>
              <button
                onClick={onClose}
                className="w-full py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-black text-sm shadow-lg shadow-purple-600/25"
              >
                Close & Continue
              </button>
            </div>
          ) : (
            <button
              onClick={() => {
                setIsRevealed(true);
                onScratchComplete(rewardPoints);
              }}
              className="text-xs text-purple-400 hover:text-purple-300 underline font-medium"
            >
              Auto-Scratch Card
            </button>
          )}

        </div>

      </div>
    </div>
  );
};

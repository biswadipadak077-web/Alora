import React, { useState, useEffect } from 'react';
import { X, Brain, CheckCircle2, AlertCircle, Clock, Trophy, Sparkles } from 'lucide-react';
import { QuizTask } from '../types';

interface QuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  quiz: QuizTask;
  onQuizComplete: (pointsEarned: number) => void;
}

export const QuizModal: React.FC<QuizModalProps> = ({
  isOpen,
  onClose,
  quiz,
  onQuizComplete,
}) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
  const [timeLeft, setTimeLeft] = useState(quiz.timeLimitSeconds || 60);
  const [isFinished, setIsFinished] = useState(false);
  const [score, setScore] = useState(0);

  useEffect(() => {
    if (!isOpen || isFinished) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          calculateFinalResult();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isOpen, isFinished, currentQuestionIndex]);

  if (!isOpen) return null;

  const currentQ = quiz.questions[currentQuestionIndex];

  const handleSelectOption = (optionIndex: number) => {
    const updated = [...selectedAnswers];
    updated[currentQuestionIndex] = optionIndex;
    setSelectedAnswers(updated);
  };

  const handleNext = () => {
    if (currentQuestionIndex < quiz.questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      calculateFinalResult();
    }
  };

  const calculateFinalResult = () => {
    let correctCount = 0;
    quiz.questions.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correctAnswer) {
        correctCount++;
      }
    });

    const calculatedScore = correctCount;
    setScore(calculatedScore);
    setIsFinished(true);

    // If passed at least 50% correct, award full or proportional points
    const passRatio = correctCount / quiz.questions.length;
    const finalPoints = Math.round(quiz.points * Math.max(0.4, passRatio));
    onQuizComplete(finalPoints);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl relative text-white">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-cyan-600 to-blue-700 p-5 relative flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-black text-white">{quiz.title}</h2>
              <p className="text-xs text-cyan-100 font-medium">Topic: {quiz.topic}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-black/20 hover:bg-black/40 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        {!isFinished ? (
          <div className="p-6">
            {/* Progress & Timer */}
            <div className="flex items-center justify-between mb-4 text-xs font-semibold text-slate-400">
              <span>
                Question {currentQuestionIndex + 1} of {quiz.questions.length}
              </span>
              <span className="flex items-center gap-1 text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded-full border border-cyan-500/20">
                <Clock className="w-3.5 h-3.5 animate-spin" />
                {timeLeft}s remaining
              </span>
            </div>

            {/* Question Box */}
            <div className="bg-slate-800/60 border border-slate-700/60 rounded-2xl p-4 mb-5">
              <h3 className="text-base font-bold text-white leading-snug">
                {currentQ.question}
              </h3>
            </div>

            {/* Options List */}
            <div className="space-y-3 mb-6">
              {currentQ.options.map((optionText, optIdx) => {
                const isSelected = selectedAnswers[currentQuestionIndex] === optIdx;
                return (
                  <button
                    key={optIdx}
                    onClick={() => handleSelectOption(optIdx)}
                    className={`w-full p-3.5 rounded-xl text-left text-xs sm:text-sm font-medium transition-all flex items-center justify-between border ${
                      isSelected
                        ? 'bg-cyan-500/20 border-cyan-400 text-white shadow-lg shadow-cyan-500/10'
                        : 'bg-slate-800/40 border-slate-700/60 text-slate-300 hover:bg-slate-800 hover:border-slate-600'
                    }`}
                  >
                    <span>{optionText}</span>
                    <div
                      className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                        isSelected
                          ? 'border-cyan-400 bg-cyan-400 text-slate-950'
                          : 'border-slate-600'
                      }`}
                    >
                      {isSelected && <CheckCircle2 className="w-3.5 h-3.5" />}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Footer Navigation */}
            <button
              disabled={selectedAnswers[currentQuestionIndex] === undefined}
              onClick={handleNext}
              className={`w-full py-3 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 ${
                selectedAnswers[currentQuestionIndex] === undefined
                  ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
                  : 'bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-slate-950 font-black shadow-lg shadow-cyan-500/25'
              }`}
            >
              {currentQuestionIndex < quiz.questions.length - 1 ? 'Next Question' : 'Submit Quiz'}
            </button>
          </div>
        ) : (
          /* Results Summary View */
          <div className="p-8 text-center">
            <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-emerald-500 to-cyan-400 p-1 mx-auto mb-4 shadow-xl shadow-emerald-500/20">
              <div className="w-full h-full bg-slate-950 rounded-full flex items-center justify-center">
                <Trophy className="w-10 h-10 text-emerald-400 animate-bounce" />
              </div>
            </div>

            <h3 className="text-2xl font-black text-white mb-1">Quiz Completed!</h3>
            <p className="text-xs text-slate-400 mb-6">
              You scored <strong className="text-emerald-400">{score}</strong> out of {quiz.questions.length} questions correctly.
            </p>

            <div className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-4 mb-6 flex items-center justify-between">
              <div className="text-left">
                <div className="text-xs text-slate-400">Reward Earned</div>
                <div className="text-xl font-black text-emerald-400 flex items-center gap-1">
                  <span>+{Math.round(quiz.points * (score / quiz.questions.length || 0.5))}</span>
                  <span className="text-xs">points</span>
                </div>
              </div>
              <div className="flex items-center gap-1 bg-emerald-500/20 text-emerald-300 text-xs px-3 py-1.5 rounded-xl border border-emerald-500/30 font-bold">
                <Sparkles className="w-4 h-4" />
                <span>Credited to Wallet</span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm shadow-lg shadow-emerald-500/25"
            >
              Collect Reward & Exit
            </button>
          </div>
        )}

      </div>
    </div>
  );
};

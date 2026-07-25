import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { TaskCard } from './components/TaskCard';
import { DailyStreakModal } from './components/DailyStreakModal';
import { QuizModal } from './components/QuizModal';
import { SpinWheelModal } from './components/SpinWheelModal';
import { ScratchCardModal } from './components/ScratchCardModal';
import { SurveyModal } from './components/SurveyModal';
import { VideoAdModal } from './components/VideoAdModal';
import { ArticleReaderModal } from './components/ArticleReaderModal';
import { WithdrawModal } from './components/WithdrawModal';
import { TransactionsTab } from './components/TransactionsTab';
import { LeaderboardTab } from './components/LeaderboardTab';
import { ReferralModal } from './components/ReferralModal';
import { ProfileModal } from './components/ProfileModal';
import { Toast } from './components/Toast';

import {
  INITIAL_TASKS,
  SAMPLE_QUIZZES,
  INITIAL_LEADERBOARD,
  POINTS_TO_INR_RATIO,
} from './data/initialData';
import { Task, Transaction, UserState, QuizTask } from './types';

import {
  Sparkles,
  Flame,
  Gift,
  Trophy,
  Wallet,
  ArrowUpRight,
  ShieldCheck,
  Zap,
  CheckCircle2,
  RefreshCw,
  Clock,
  ChevronRight,
  Brain,
  Disc,
} from 'lucide-react';
import confetti from 'canvas-confetti';

const LOCAL_STORAGE_KEY = 'taskearn_user_state_v1';

const INITIAL_USER_STATE: UserState = {
  pointsBalance: 1250, // Starting bonus points (₹12.50) so user can test instant withdrawal right away!
  totalPointsEarned: 1250,
  totalWithdrawnInr: 0,
  streakCount: 3,
  lastCheckInDate: null,
  completedTaskIds: [],
  transactions: [
    {
      id: 'tx_welcome',
      type: 'earn',
      title: 'Welcome Sign-up Bonus',
      description: 'Account activation gift points',
      points: 1250,
      amountInInr: 12.5,
      status: 'completed',
      createdAt: new Date().toLocaleString(),
    },
  ],
  profile: {
    name: 'Biswabijoy Adak',
    email: 'biswabijoyadak@gmail.com',
    upiId: 'biswabijoy@paytm',
    phone: '+91 9876543210',
    referralCode: 'TASK2026',
    joinedDate: new Date().toLocaleDateString(),
  },
  tier: 'Gold',
};

export default function App() {
  // Load initial state from LocalStorage or default
  const [userState, setUserState] = useState<UserState>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse state:', e);
      }
    }
    return INITIAL_USER_STATE;
  });

  // Save to LocalStorage on changes
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(userState));
  }, [userState]);

  // Active View Tab
  const [activeTab, setActiveTab] = useState<'tasks' | 'withdraw' | 'history' | 'leaderboard'>('tasks');

  // Modal States
  const [activeModal, setActiveModal] = useState<
    'streak' | 'quiz' | 'spin' | 'scratch' | 'survey' | 'video' | 'read' | 'withdraw' | 'referral' | 'profile' | null
  >(null);

  const [selectedQuiz, setSelectedQuiz] = useState<QuizTask>(SAMPLE_QUIZZES[0]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Helper to credit points to user wallet
  const creditPoints = (points: number, sourceTitle: string) => {
    const amountInr = points / POINTS_TO_INR_RATIO;
    const newTx: Transaction = {
      id: `tx_earn_${Date.now()}`,
      type: 'earn',
      title: sourceTitle,
      description: `Task completed successfully`,
      points,
      amountInInr: amountInr,
      status: 'completed',
      createdAt: new Date().toLocaleString(),
    };

    setUserState((prev) => ({
      ...prev,
      pointsBalance: prev.pointsBalance + points,
      totalPointsEarned: prev.totalPointsEarned + points,
      transactions: [newTx, ...prev.transactions],
    }));

    showToast(`+${points} Points Credited! (₹${amountInr.toFixed(2)})`);
  };

  // Launch Task Trigger
  const handleLaunchTask = (task: Task) => {
    if (task.category === 'quiz') {
      const quiz = SAMPLE_QUIZZES.find((q) => q.id === task.id) || SAMPLE_QUIZZES[0];
      setSelectedQuiz(quiz);
      setActiveModal('quiz');
    } else if (task.category === 'spin') {
      setActiveModal('spin');
    } else if (task.category === 'scratch') {
      setActiveModal('scratch');
    } else if (task.category === 'survey') {
      setActiveModal('survey');
    } else if (task.category === 'video') {
      setActiveModal('video');
    } else if (task.category === 'read') {
      setActiveModal('read');
    } else if (task.category === 'social') {
      // Mark social completed
      markTaskCompleted(task.id);
      creditPoints(task.points, task.title);
    }
  };

  const markTaskCompleted = (taskId: string) => {
    setUserState((prev) => {
      if (prev.completedTaskIds.includes(taskId)) return prev;
      return {
        ...prev,
        completedTaskIds: [...prev.completedTaskIds, taskId],
      };
    });
  };

  // Claim Daily Streak
  const handleClaimDailyCheckIn = (points: number) => {
    const today = new Date().toISOString().split('T')[0];
    setUserState((prev) => ({
      ...prev,
      streakCount: prev.streakCount + 1,
      lastCheckInDate: today,
    }));
    creditPoints(points, `Day ${userState.streakCount + 1} Check-in Bonus`);
    setActiveModal(null);
  };

  // Handle Withdrawal Success Callback
  const handleWithdrawSuccess = (tx: Transaction) => {
    setUserState((prev) => ({
      ...prev,
      pointsBalance: prev.pointsBalance - tx.points,
      totalWithdrawnInr: prev.totalWithdrawnInr + tx.amountInInr,
      transactions: [tx, ...prev.transactions],
    }));

    showToast(`Withdrawal of ₹${tx.amountInInr} Processed Successfully!`);
  };

  // Update UPI ID
  const handleUpdateUpiId = (newUpi: string) => {
    setUserState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        upiId: newUpi,
      },
    }));
  };

  // Referral code claim
  const handleClaimFriendCode = (code: string): boolean => {
    if (userState.profile.referredBy) return false;

    setUserState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        referredBy: code,
      },
    }));

    creditPoints(200, 'Friend Referral Bonus');
    return true;
  };

  // Add 1000 test demo points
  const handleAddTestPoints = () => {
    creditPoints(1000, 'Demo Test Bonus');
  };

  // Reset demo data
  const handleResetData = () => {
    localStorage.removeItem(LOCAL_STORAGE_KEY);
    setUserState(INITIAL_USER_STATE);
    showToast('Reset to initial demo state!');
    setActiveModal(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col">
      
      {/* Top Sticky Header */}
      <Header
        pointsBalance={userState.pointsBalance}
        streakCount={userState.streakCount}
        onOpenWithdraw={() => setActiveModal('withdraw')}
        onOpenStreak={() => setActiveModal('streak')}
        onOpenLeaderboard={() => setActiveTab('leaderboard')}
        onOpenReferral={() => setActiveModal('referral')}
        onOpenProfile={() => setActiveModal('profile')}
        onAddTestPoints={handleAddTestPoints}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        
        {/* TAB 1: EARN TASKS HUB */}
        {activeTab === 'tasks' && (
          <div className="space-y-8 animate-fadeIn">
            
            {/* Top Balance Banner Card */}
            <div className="bg-white border border-slate-200 p-6 sm:p-8 rounded-sm shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-indigo-50 text-indigo-700 text-xs font-bold uppercase tracking-widest mb-3">
                  <Zap className="w-3.5 h-3.5 text-indigo-600" />
                  Instant Bank & Voucher Rewards
                </div>

                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 uppercase tracking-tight">
                  Daily Quest Board
                </h2>

                <p className="text-xs sm:text-sm text-slate-600 mt-2 max-w-xl leading-relaxed">
                  Complete quests, daily check-ins, lucky spins, and scratch cards. Exchange 100 Points for ₹1.00 INR direct cash!
                </p>
              </div>

              {/* Quick Wallet Balance Card */}
              <div className="bg-slate-900 text-white p-5 rounded-sm shadow-md min-w-[240px] flex flex-col justify-between">
                <div className="flex items-center justify-between text-xs text-slate-400 font-semibold uppercase tracking-widest mb-2">
                  <span>Available Balance</span>
                  <span className="text-indigo-400 font-mono">100 PTS = ₹1</span>
                </div>

                <div className="my-1">
                  <span className="text-2xl sm:text-3xl font-mono font-bold text-white">
                    {userState.pointsBalance.toLocaleString()} PTS
                  </span>
                  <div className="text-xs font-mono text-indigo-300 font-bold mt-1">
                    ≈ ₹{(userState.pointsBalance / POINTS_TO_INR_RATIO).toFixed(2)} INR
                  </div>
                </div>

                <button
                  onClick={() => setActiveModal('withdraw')}
                  className="mt-4 w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs uppercase tracking-wider rounded transition-colors flex items-center justify-center gap-1.5"
                >
                  <span>Withdraw to Wallet</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Quick Feature Shortcut Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <button
                onClick={() => setActiveModal('streak')}
                className="bg-white border border-slate-200 hover:border-indigo-500 p-4 rounded-sm transition-colors flex items-center gap-3 text-left shadow-xs cursor-pointer group"
              >
                <div className="w-10 h-10 rounded bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-600 flex-none">
                  <Flame className="w-5 h-5 fill-amber-500" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900 uppercase tracking-wider">Daily Streak</div>
                  <div className="text-[10px] text-slate-500 font-mono font-medium">Up to +800 PTS</div>
                </div>
              </button>

              <button
                onClick={() => setActiveModal('spin')}
                className="bg-white border border-slate-200 hover:border-indigo-500 p-4 rounded-sm transition-colors flex items-center gap-3 text-left shadow-xs cursor-pointer group"
              >
                <div className="w-10 h-10 rounded bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 flex-none">
                  <Disc className="w-5 h-5 animate-spin" style={{ animationDuration: '8s' }} />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900 uppercase tracking-wider">Lucky Wheel</div>
                  <div className="text-[10px] text-slate-500 font-mono font-medium">Win 1,000 PTS Jackpot</div>
                </div>
              </button>

              <button
                onClick={() => setActiveModal('scratch')}
                className="bg-white border border-slate-200 hover:border-indigo-500 p-4 rounded-sm transition-colors flex items-center gap-3 text-left shadow-xs cursor-pointer group"
              >
                <div className="w-10 h-10 rounded bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 flex-none">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900 uppercase tracking-wider">Scratch Card</div>
                  <div className="text-[10px] text-slate-500 font-mono font-medium">Hidden Bonus Cards</div>
                </div>
              </button>

              <button
                onClick={() => setActiveModal('referral')}
                className="bg-white border border-slate-200 hover:border-indigo-500 p-4 rounded-sm transition-colors flex items-center gap-3 text-left shadow-xs cursor-pointer group"
              >
                <div className="w-10 h-10 rounded bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 flex-none">
                  <Gift className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900 uppercase tracking-wider">Refer Friends</div>
                  <div className="text-[10px] text-slate-500 font-mono font-medium">+200 PTS per invite</div>
                </div>
              </button>
            </div>

            {/* Quests List Header */}
            <div>
              <div className="flex items-center justify-between mb-4 bg-white border border-slate-200 p-4 rounded-sm">
                <div>
                  <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-indigo-600" />
                    <span>Active Daily Tasks</span>
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">Complete tasks below to earn instant points credited to your wallet balance</p>
                </div>

                <div className="flex gap-2">
                  <span className="px-3 py-1 bg-emerald-100 text-emerald-800 text-[10px] font-bold rounded-full uppercase">
                    {userState.completedTaskIds.length} Completed
                  </span>
                  <span className="px-3 py-1 bg-amber-100 text-amber-800 text-[10px] font-bold rounded-full uppercase">
                    {INITIAL_TASKS.length - userState.completedTaskIds.length} Pending
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                {INITIAL_TASKS.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    isCompleted={userState.completedTaskIds.includes(task.id)}
                    onLaunchTask={(t) => {
                      markTaskCompleted(t.id);
                      handleLaunchTask(t);
                    }}
                  />
                ))}
              </div>
            </div>

          </div>
        )}

        {/* TAB 2: WITHDRAW TAB */}
        {activeTab === 'withdraw' && (
          <div className="animate-fadeIn">
            <div className="text-center py-12 bg-white border border-slate-200 p-8 rounded-sm">
              <Wallet className="w-12 h-12 text-indigo-600 mx-auto mb-3" />
              <h3 className="text-xl font-bold text-slate-900 uppercase mb-2">Instant Withdrawal Hub</h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto mb-6">
                Transfer cash balance directly to your UPI VPA or redeem instantly for Amazon, Flipkart, & Google Play vouchers.
              </p>
              <button
                onClick={() => setActiveModal('withdraw')}
                className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs uppercase tracking-widest rounded transition-colors shadow-xs"
              >
                Open Withdrawal Interface
              </button>
            </div>
          </div>
        )}

        {/* TAB 3: TRANSACTIONS TAB */}
        {activeTab === 'history' && (
          <div className="animate-fadeIn">
            <TransactionsTab transactions={userState.transactions} />
          </div>
        )}

        {/* TAB 4: LEADERBOARD TAB */}
        {activeTab === 'leaderboard' && (
          <div className="animate-fadeIn">
            <LeaderboardTab
              leaderboard={INITIAL_LEADERBOARD}
              currentUserPoints={userState.totalPointsEarned}
            />
          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-indigo-600" />
            <span className="font-semibold text-slate-700 uppercase tracking-wider">Alora • NPCI & Bank Settlement Verified</span>
          </div>
          <div className="font-mono text-slate-500">
            100 PTS = ₹1.00 INR | Instant UPI Settlement
          </div>
        </div>
      </footer>

      {/* MODALS */}

      {/* 1. Daily Streak Modal */}
      <DailyStreakModal
        isOpen={activeModal === 'streak'}
        onClose={() => setActiveModal(null)}
        streakCount={userState.streakCount}
        lastCheckInDate={userState.lastCheckInDate}
        onClaimDailyCheckIn={handleClaimDailyCheckIn}
      />

      {/* 2. Quiz Modal */}
      <QuizModal
        isOpen={activeModal === 'quiz'}
        onClose={() => setActiveModal(null)}
        quiz={selectedQuiz}
        onQuizComplete={(pts) => {
          creditPoints(pts, `Quiz: ${selectedQuiz.title}`);
        }}
      />

      {/* 3. Spin Wheel Modal */}
      <SpinWheelModal
        isOpen={activeModal === 'spin'}
        onClose={() => setActiveModal(null)}
        onSpinComplete={(pts) => {
          creditPoints(pts, 'Daily Lucky Wheel Spin');
        }}
      />

      {/* 4. Scratch Card Modal */}
      <ScratchCardModal
        isOpen={activeModal === 'scratch'}
        onClose={() => setActiveModal(null)}
        onScratchComplete={(pts) => {
          creditPoints(pts, 'Daily Scratch Card Bonus');
        }}
      />

      {/* 5. Survey Modal */}
      <SurveyModal
        isOpen={activeModal === 'survey'}
        onClose={() => setActiveModal(null)}
        onSurveyComplete={(pts) => {
          creditPoints(pts, 'App Feedback Survey');
        }}
      />

      {/* 6. Video Ad Modal */}
      <VideoAdModal
        isOpen={activeModal === 'video'}
        onClose={() => setActiveModal(null)}
        onVideoComplete={(pts) => {
          creditPoints(pts, 'Sponsored Video View');
        }}
      />

      {/* 7. Article Reader Modal */}
      <ArticleReaderModal
        isOpen={activeModal === 'read'}
        onClose={() => setActiveModal(null)}
        onArticleReadComplete={(pts) => {
          creditPoints(pts, 'Tech Digest Reader');
        }}
      />

      {/* 8. Withdraw Modal */}
      <WithdrawModal
        isOpen={activeModal === 'withdraw'}
        onClose={() => setActiveModal(null)}
        pointsBalance={userState.pointsBalance}
        userUpiId={userState.profile.upiId}
        onUpdateUpiId={handleUpdateUpiId}
        onWithdrawSuccess={handleWithdrawSuccess}
      />

      {/* 9. Referral Modal */}
      <ReferralModal
        isOpen={activeModal === 'referral'}
        onClose={() => setActiveModal(null)}
        referralCode={userState.profile.referralCode}
        onClaimFriendCode={handleClaimFriendCode}
      />

      {/* 10. Profile Modal */}
      <ProfileModal
        isOpen={activeModal === 'profile'}
        onClose={() => setActiveModal(null)}
        userState={userState}
        onSaveUpiId={handleUpdateUpiId}
        onResetData={handleResetData}
      />

      {/* Toast Notification */}
      <Toast
        message={toastMessage}
        onClose={() => setToastMessage(null)}
      />

    </div>
  );
}

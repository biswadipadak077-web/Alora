export type TaskCategory = 'daily' | 'quiz' | 'spin' | 'scratch' | 'survey' | 'social' | 'video' | 'read';

export interface Task {
  id: string;
  title: string;
  description: string;
  points: number;
  category: TaskCategory;
  iconName: string;
  isCompleted: boolean;
  completedAt?: string;
  timeEstimate?: string;
  difficulty?: 'Easy' | 'Medium' | 'Hot';
  actionText?: string;
  externalUrl?: string;
  cooldownHours?: number;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface QuizTask {
  id: string;
  title: string;
  topic: string;
  points: number;
  questions: QuizQuestion[];
  timeLimitSeconds: number;
}

export interface VoucherBrand {
  id: string;
  name: string;
  category: 'Shopping' | 'Food' | 'Entertainment' | 'Gaming' | 'Travel';
  logoUrl: string;
  color: string;
  denominationPoints: { points: number; valueInInr: number }[];
  instructions: string;
}

export type PaymentMethod = 'upi' | 'voucher';

export interface Transaction {
  id: string;
  type: 'earn' | 'withdraw';
  title: string;
  description: string;
  points: number;
  amountInInr: number;
  paymentMethod?: PaymentMethod;
  upiId?: string;
  voucherBrand?: string;
  voucherCode?: string;
  voucherPin?: string;
  utrNumber?: string;
  status: 'completed' | 'processing' | 'failed';
  createdAt: string;
}

export interface DailyStreakDay {
  day: number;
  points: number;
  bonusItem?: string;
}

export interface LeaderboardUser {
  rank: number;
  name: string;
  avatar: string;
  pointsEarned: number;
  totalWithdrawnInr: number;
  badge: 'Gold' | 'Silver' | 'Bronze' | 'Star';
  isCurrentUser?: boolean;
}

export interface UserProfile {
  name: string;
  email: string;
  upiId: string;
  phone: string;
  referralCode: string;
  referredBy?: string;
  joinedDate: string;
}

export interface UserState {
  pointsBalance: number;
  totalPointsEarned: number;
  totalWithdrawnInr: number;
  streakCount: number;
  lastCheckInDate: string | null;
  completedTaskIds: string[];
  transactions: Transaction[];
  profile: UserProfile;
  tier: 'Bronze' | 'Silver' | 'Gold' | 'Platinum' | 'Diamond';
}

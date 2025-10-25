export interface Contest {
  id: string;
  name: string;
  description: string;
  category: string;
  prize: number;
  totalQuestions: number;
  difficulty: 'easy' | 'medium' | 'hard';
  participants: number;
  endsAt: Date;
  image: string;
}

export interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface User {
  nullifierHash: string;
  walletAddress?: string;
  verifiedAt: Date;
}

export interface QuizResult {
  contestId: string;
  correctAnswers: number;
  totalQuestions: number;
  prizeWon: number;
  completedAt: Date;
}

export type Theme = 'light' | 'dark';
export type VerificationStatus = 'idle' | 'verifying' | 'verified' | 'error';

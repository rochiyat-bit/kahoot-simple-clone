// Game Type Definitions

import { Question, Quiz } from './quiz';

export type GameStatus = 'lobby' | 'in_progress' | 'completed';

export interface GameSession {
  id: string;
  quizId: string;
  userId: string;
  gamePin: string;
  status: GameStatus;
  currentQuestionIndex: number;
  questionStartedAt?: Date;
  quiz?: Quiz;
  participants?: Participant[];
  createdAt?: Date;
  updatedAt?: Date;
}

export interface Participant {
  id: string;
  gameSessionId: string;
  nickname: string;
  avatar: string;
  totalScore: number;
  isActive: boolean;
  answers?: ParticipantAnswer[];
  createdAt?: Date;
  updatedAt?: Date;
}

export interface ParticipantAnswer {
  id: string;
  participantId: string;
  questionId: string;
  answerId: string;
  responseTime: number; // milliseconds
  pointsEarned: number;
  isCorrect: boolean;
  answeredAt: Date;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface LeaderboardEntry {
  participantId: string;
  nickname: string;
  avatar: string;
  totalScore: number;
  rank: number;
  lastAnswerCorrect?: boolean;
}

export interface GameState {
  gamePin: string;
  status: GameStatus;
  currentQuestion?: Question;
  currentQuestionIndex: number;
  totalQuestions: number;
  questionStartTime?: number;
  participants: Participant[];
  leaderboard: LeaderboardEntry[];
}

export interface JoinGameInput {
  gamePin: string;
  nickname: string;
  avatar: string;
}

export interface SubmitAnswerInput {
  participantId: string;
  gamePin: string;
  questionId: string;
  answerId: string;
  responseTime: number;
}

export interface AnswerResult {
  isCorrect: boolean;
  pointsEarned: number;
  newScore: number;
  correctAnswerId: string;
  rank: number;
}

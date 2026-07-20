// Socket.io Event Type Definitions

import { Question } from './quiz';
import { Participant, LeaderboardEntry, AnswerResult } from './game';

// Client to Server Events
export interface ClientToServerEvents {
  'join-game': (data: { gamePin: string; participantId: string }) => void;
  'submit-answer': (data: {
    participantId: string;
    answerId: string;
    responseTime: number;
  }) => void;
  'host-start-game': (data: { gamePin: string }) => void;
  'host-next-question': (data: { gamePin: string }) => void;
  'host-end-game': (data: { gamePin: string }) => void;
}

// Server to Client Events
export interface ServerToClientEvents {
  'participant-joined': (data: { participant: Participant }) => void;
  'participant-left': (data: { participantId: string }) => void;
  'game-started': (data: {
    question: Question;
    questionNumber: number;
    totalQuestions: number;
  }) => void;
  'question-started': (data: {
    question: Question;
    startTime: number;
    questionNumber: number;
  }) => void;
  'answer-submitted': (data: {
    participantId: string;
    nickname: string;
  }) => void;
  'answer-result': (data: AnswerResult) => void;
  'leaderboard-update': (data: { leaderboard: LeaderboardEntry[] }) => void;
  'question-ended': (data: {
    correctAnswerId: string;
    leaderboard: LeaderboardEntry[];
  }) => void;
  'next-question': (data: {
    question: Question;
    questionNumber: number;
    totalQuestions: number;
  }) => void;
  'game-ended': (data: {
    finalResults: LeaderboardEntry[];
  }) => void;
  'error': (data: { message: string }) => void;
}

// Inter-server Events (for scaling with Redis adapter)
export interface InterServerEvents {
  ping: () => void;
}

// Socket Data
export interface SocketData {
  gamePin?: string;
  participantId?: string;
  userId?: string;
  isHost?: boolean;
}

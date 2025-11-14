// Game State Management Store

import { create } from 'zustand';
import { GameState, LeaderboardEntry } from '@/types/game';
import { Question } from '@/types/quiz';

interface GameStore extends GameState {
  // Actions
  setGamePin: (gamePin: string) => void;
  setStatus: (status: GameState['status']) => void;
  setCurrentQuestion: (question: Question | undefined) => void;
  setCurrentQuestionIndex: (index: number) => void;
  setTotalQuestions: (total: number) => void;
  setQuestionStartTime: (time: number | undefined) => void;
  setParticipants: (participants: GameState['participants']) => void;
  addParticipant: (participant: GameState['participants'][0]) => void;
  removeParticipant: (participantId: string) => void;
  updateParticipantScore: (participantId: string, newScore: number) => void;
  setLeaderboard: (leaderboard: LeaderboardEntry[]) => void;
  reset: () => void;
}

const initialState: GameState = {
  gamePin: '',
  status: 'lobby',
  currentQuestion: undefined,
  currentQuestionIndex: 0,
  totalQuestions: 0,
  questionStartTime: undefined,
  participants: [],
  leaderboard: [],
};

export const useGameStore = create<GameStore>((set) => ({
  ...initialState,

  setGamePin: (gamePin) => set({ gamePin }),

  setStatus: (status) => set({ status }),

  setCurrentQuestion: (currentQuestion) => set({ currentQuestion }),

  setCurrentQuestionIndex: (currentQuestionIndex) => set({ currentQuestionIndex }),

  setTotalQuestions: (totalQuestions) => set({ totalQuestions }),

  setQuestionStartTime: (questionStartTime) => set({ questionStartTime }),

  setParticipants: (participants) => set({ participants }),

  addParticipant: (participant) =>
    set((state) => ({
      participants: [...state.participants, participant],
    })),

  removeParticipant: (participantId) =>
    set((state) => ({
      participants: state.participants.filter((p) => p.id !== participantId),
    })),

  updateParticipantScore: (participantId, newScore) =>
    set((state) => ({
      participants: state.participants.map((p) =>
        p.id === participantId ? { ...p, totalScore: newScore } : p
      ),
    })),

  setLeaderboard: (leaderboard) => set({ leaderboard }),

  reset: () => set(initialState),
}));

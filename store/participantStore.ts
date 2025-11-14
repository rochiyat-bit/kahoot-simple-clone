// Participant State Management Store

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface ParticipantState {
  participantId: string | null;
  nickname: string | null;
  avatar: string | null;
  gamePin: string | null;
  currentScore: number;
  currentRank: number;
  hasAnswered: boolean;
  selectedAnswerId: string | null;
}

interface ParticipantStore extends ParticipantState {
  // Actions
  setParticipantData: (data: {
    participantId: string;
    nickname: string;
    avatar: string;
    gamePin: string;
  }) => void;
  setCurrentScore: (score: number) => void;
  setCurrentRank: (rank: number) => void;
  setHasAnswered: (hasAnswered: boolean) => void;
  setSelectedAnswerId: (answerId: string | null) => void;
  reset: () => void;
}

const initialState: ParticipantState = {
  participantId: null,
  nickname: null,
  avatar: null,
  gamePin: null,
  currentScore: 0,
  currentRank: 0,
  hasAnswered: false,
  selectedAnswerId: null,
};

export const useParticipantStore = create<ParticipantStore>()(
  persist(
    (set) => ({
      ...initialState,

      setParticipantData: (data) =>
        set({
          participantId: data.participantId,
          nickname: data.nickname,
          avatar: data.avatar,
          gamePin: data.gamePin,
        }),

      setCurrentScore: (currentScore) => set({ currentScore }),

      setCurrentRank: (currentRank) => set({ currentRank }),

      setHasAnswered: (hasAnswered) => set({ hasAnswered }),

      setSelectedAnswerId: (selectedAnswerId) => set({ selectedAnswerId }),

      reset: () => set(initialState),
    }),
    {
      name: 'participant-storage', // Storage key
      partialize: (state) => ({
        // Only persist these fields
        participantId: state.participantId,
        nickname: state.nickname,
        avatar: state.avatar,
        gamePin: state.gamePin,
      }),
    }
  )
);

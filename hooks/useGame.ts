// Game Logic Hook

'use client';

import { useEffect, useCallback } from 'react';
import { useGameStore } from '@/store/gameStore';
import { useSocket } from './useSocket';
import { Question } from '@/types/quiz';
import { Participant, LeaderboardEntry, AnswerResult } from '@/types/game';

export function useGame(gamePin: string) {
  const { socket, isConnected } = useSocket();
  const gameStore = useGameStore();

  // Setup socket event listeners
  useEffect(() => {
    if (!socket || !isConnected) return;

    // Handle participant joined
    socket.on('participant-joined', ({ participant }: { participant: Participant }) => {
      gameStore.addParticipant(participant);
    });

    // Handle participant left
    socket.on('participant-left', ({ participantId }: { participantId: string }) => {
      gameStore.removeParticipant(participantId);
    });

    // Handle game started
    socket.on('game-started', ({ question, questionNumber, totalQuestions }) => {
      gameStore.setStatus('in_progress');
      gameStore.setCurrentQuestion(question);
      gameStore.setCurrentQuestionIndex(questionNumber - 1);
      gameStore.setTotalQuestions(totalQuestions);
      gameStore.setQuestionStartTime(Date.now());
    });

    // Handle question started
    socket.on('question-started', ({ question, startTime, questionNumber }) => {
      gameStore.setCurrentQuestion(question);
      gameStore.setCurrentQuestionIndex(questionNumber - 1);
      gameStore.setQuestionStartTime(startTime);
    });

    // Handle answer result
    socket.on('answer-result', (result: AnswerResult) => {
      gameStore.updateParticipantScore(result.newScore, result.newScore);
    });

    // Handle leaderboard update
    socket.on('leaderboard-update', ({ leaderboard }: { leaderboard: LeaderboardEntry[] }) => {
      gameStore.setLeaderboard(leaderboard);
    });

    // Handle question ended
    socket.on('question-ended', ({ correctAnswerId, leaderboard }) => {
      gameStore.setLeaderboard(leaderboard);
    });

    // Handle next question
    socket.on('next-question', ({ question, questionNumber, totalQuestions }) => {
      gameStore.setCurrentQuestion(question);
      gameStore.setCurrentQuestionIndex(questionNumber - 1);
      gameStore.setTotalQuestions(totalQuestions);
      gameStore.setQuestionStartTime(Date.now());
    });

    // Handle game ended
    socket.on('game-ended', ({ finalResults }) => {
      gameStore.setStatus('completed');
      gameStore.setLeaderboard(finalResults);
    });

    // Cleanup
    return () => {
      socket.off('participant-joined');
      socket.off('participant-left');
      socket.off('game-started');
      socket.off('question-started');
      socket.off('answer-result');
      socket.off('leaderboard-update');
      socket.off('question-ended');
      socket.off('next-question');
      socket.off('game-ended');
    };
  }, [socket, isConnected, gameStore]);

  // Join game as participant
  const joinGame = useCallback(
    (participantId: string) => {
      if (!socket) return;
      socket.emit('join-game', { gamePin, participantId });
    },
    [socket, gamePin]
  );

  // Start game (host only)
  const startGame = useCallback(() => {
    if (!socket) return;
    socket.emit('host-start-game', { gamePin });
  }, [socket, gamePin]);

  // Move to next question (host only)
  const nextQuestion = useCallback(() => {
    if (!socket) return;
    socket.emit('host-next-question', { gamePin });
  }, [socket, gamePin]);

  // End game (host only)
  const endGame = useCallback(() => {
    if (!socket) return;
    socket.emit('host-end-game', { gamePin });
  }, [socket, gamePin]);

  return {
    isConnected,
    joinGame,
    startGame,
    nextQuestion,
    endGame,
    ...gameStore,
  };
}

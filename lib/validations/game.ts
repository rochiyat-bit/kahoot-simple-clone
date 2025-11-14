// Game Validation Schemas

import { z } from 'zod';

/**
 * Create game session validation schema
 */
export const createGameSchema = z.object({
  quizId: z.string().uuid('Invalid quiz ID'),
});

export type CreateGameInput = z.infer<typeof createGameSchema>;

/**
 * Game PIN validation schema
 */
export const gamePinSchema = z.object({
  gamePin: z
    .string()
    .length(6, 'Game PIN must be exactly 6 digits')
    .regex(/^\d{6}$/, 'Game PIN must contain only digits'),
});

export type GamePinInput = z.infer<typeof gamePinSchema>;

/**
 * Host start game validation schema
 */
export const startGameSchema = z.object({
  gamePin: z.string().length(6).regex(/^\d{6}$/),
});

export type StartGameInput = z.infer<typeof startGameSchema>;

/**
 * Host next question validation schema
 */
export const nextQuestionSchema = z.object({
  gamePin: z.string().length(6).regex(/^\d{6}$/),
});

export type NextQuestionInput = z.infer<typeof nextQuestionSchema>;

/**
 * End game validation schema
 */
export const endGameSchema = z.object({
  gamePin: z.string().length(6).regex(/^\d{6}$/),
});

export type EndGameInput = z.infer<typeof endGameSchema>;

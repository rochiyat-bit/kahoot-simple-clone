// Participant Validation Schemas

import { z } from 'zod';

/**
 * Join game validation schema
 */
export const joinGameSchema = z.object({
  gamePin: z
    .string()
    .length(6, 'Game PIN must be exactly 6 digits')
    .regex(/^\d{6}$/, 'Game PIN must contain only digits'),
  nickname: z
    .string()
    .min(3, 'Nickname must be at least 3 characters')
    .max(20, 'Nickname must be at most 20 characters')
    .regex(/^[a-zA-Z0-9 ]+$/, 'Nickname can only contain letters, numbers, and spaces'),
  avatar: z
    .string()
    .regex(/^avatar-(1[0-9]|20|[1-9])$/, 'Invalid avatar selection'),
});

export type JoinGameInput = z.infer<typeof joinGameSchema>;

/**
 * Submit answer validation schema
 */
export const submitAnswerSchema = z.object({
  participantId: z.string().uuid('Invalid participant ID'),
  gamePin: z.string().length(6).regex(/^\d{6}$/),
  questionId: z.string().uuid('Invalid question ID'),
  answerId: z.string().uuid('Invalid answer ID'),
  responseTime: z
    .number()
    .int('Response time must be an integer')
    .min(0, 'Response time cannot be negative')
    .max(180000, 'Response time cannot exceed 180 seconds'),
});

export type SubmitAnswerInput = z.infer<typeof submitAnswerSchema>;
